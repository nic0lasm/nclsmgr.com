#!/bin/sh
# Vérifie les politiques CSP servies par Caddy devant un service web factice, et les en-têtes de
# requête qu'il retire ou réécrit avant l'application.
# Usage : verifier-en-tetes.sh <port HTTPS local> [<port d'une instance qui tient l'essai pour Cloudflare>]
set -eu
port=$1
port_cf=${2:-}
echecs=0

csp() {
	curl -sk --noproxy "*" --resolve "nclsmgr.com:$port:127.0.0.1" -o /dev/null -D - "$@" |
		tr -d '\r' | grep -i '^content-security-policy:' | sed 's/^[^:]*: //'
}

attendre() {
	nom=$1 motif=$2
	shift 2
	valeurs=$(csp "$@")
	if [ "$(printf '%s\n' "$valeurs" | grep -c .)" -ne 1 ]; then
		echo "ÉCHEC $nom : $(printf '%s\n' "$valeurs" | grep -c .) en-têtes CSP"
		echecs=$((echecs + 1))
	elif printf '%s' "$valeurs" | grep -qF -- "$motif"; then
		echo "ok $nom"
	else
		echo "ÉCHEC $nom : $valeurs"
		echecs=$((echecs + 1))
	fi
}

# En-têtes reçus par le service factice pour une requête qui tente de les imposer.
recus() {
	curl -sSk --noproxy "*" --resolve "nclsmgr.com:$1:127.0.0.1" \
		-H "X-Middleware-Subrequest: middleware" \
		-H "CF-IPCountry: FR" \
		-H "CF-Connecting-IP: 203.0.113.7" \
		-H "X-Client-IP: 198.51.100.9" \
		-H "X-Forwarded-For: 198.51.100.9" \
		-H "X-Nonce: essai" \
		-H "Content-Security-Policy: script-src 'nonce-essai'" \
		-H "Content-Security-Policy-Report-Only: script-src 'nonce-essai'" \
		"https://nclsmgr.com:$1/essai/en-tetes" || echo "requête impossible"
}

# contient <nom> <corps> <motif attendu> [<motif interdit>...]
contient() {
	nom=$1 corps=$2 motif=$3
	shift 3
	for interdit in "$@"; do
		case "$corps" in *"$interdit"*)
			echo "ÉCHEC $nom : $corps"
			echecs=$((echecs + 1))
			return
			;;
		esac
	done
	case "$corps" in
		*"$motif"*) echo "ok $nom" ;;
		*)
			echo "ÉCHEC $nom : $corps"
			echecs=$((echecs + 1))
			;;
	esac
}

u="https://nclsmgr.com:$port"
attendre "page : politique de l'application" "'nonce-essai'" "$u/fr/cv"
attendre "prefetch navigateur : repli" "script-src 'none'" -H "Purpose: prefetch" "$u/fr/cv"
attendre "prefetch Next.js : repli" "script-src 'none'" -H "Next-Router-Prefetch: 1" "$u/fr/cv"
attendre "documents réservés : politique fermée" "sandbox allow-downloads" "$u/fr/espace/documents/essai"
attendre "documents réservés en prefetch" "sandbox allow-downloads" -H "Purpose: prefetch" "$u/en/espace/documents/essai"

attendre "jeu : politique du jeu" "connect-src 'self' wss://nclsmgr.com" "$u/frontfall/"
attendre "jeu en prefetch : politique du jeu" "connect-src 'self' wss://nclsmgr.com" -H "Purpose: prefetch" "$u/frontfall/"
attendre "jeu : script d'audience Cloudflare admis" "script-src 'self' https://static.cloudflareinsights.com;" "$u/frontfall/"
attendre "jeu : envoi d'audience Cloudflare admis" "https://cloudflareinsights.com;" "$u/frontfall/"
attendre "préproduction : script d'audience Cloudflare admis" "script-src 'self' https://static.cloudflareinsights.com;" "$u/frontfall-next/"

# Jeu : préfixe retiré avant le service, cache selon le chemin, adresse sans barre redirigée.
jeu() {
	curl -sk --noproxy "*" --resolve "nclsmgr.com:$port:127.0.0.1" "$@"
}
contient "jeu : préfixe retiré" "$(jeu "$u/frontfall/assets/index-abc.js")" "frontfall /assets/index-abc.js"
contient "jeu : ressources immuables" "$(jeu -o /dev/null -D - "$u/frontfall/assets/index-abc.js" | tr -d '\r' | grep -i '^cache-control:')" "immutable"
contient "jeu : page revalidée" "$(jeu -o /dev/null -D - "$u/frontfall/" | tr -d '\r' | grep -i '^cache-control:')" "no-cache" "immutable"
contient "jeu : /frontfall redirigé" "$(jeu -o /dev/null -w '%{http_code} %{redirect_url}' "$u/frontfall")" "301 https://nclsmgr.com:$port/frontfall/"
contient "jeu : métriques fermées" "$(jeu -o /dev/null -w '%{http_code}' "$u/frontfall/metrics") $(jeu -o /dev/null -w '%{http_code}' "$u/frontfall/metrics/x")" "404 404"
contient "jeu : administration fermée" "$(jeu -o /dev/null -w '%{http_code}' "$u/frontfall/admin/maintenance")" "404"
contient "site : chemin voisin hors du jeu" "$(jeu "$u/frontfallx")" "ok" "frontfall /"

# Préproduction : son propre conteneur, mêmes règles.
attendre "préproduction : politique du jeu" "connect-src 'self' wss://nclsmgr.com" "$u/frontfall-next/"
contient "préproduction : préfixe retiré, bon conteneur" "$(jeu "$u/frontfall-next/assets/index-abc.js")" "frontfall-next /assets/index-abc.js"
contient "préproduction : ressources immuables" "$(jeu -o /dev/null -D - "$u/frontfall-next/assets/index-abc.js" | tr -d '\r' | grep -i '^cache-control:')" "immutable"
contient "préproduction : non indexée" "$(jeu -o /dev/null -D - "$u/frontfall-next/" | tr -d '\r' | grep -i '^x-robots-tag:')" "noindex"
contient "préproduction : /frontfall-next redirigé" "$(jeu -o /dev/null -w '%{http_code} %{redirect_url}' "$u/frontfall-next")" "301 https://nclsmgr.com:$port/frontfall-next/"
contient "préproduction : métriques et administration fermées" "$(jeu -o /dev/null -w '%{http_code}' "$u/frontfall-next/metrics") $(jeu -o /dev/null -w '%{http_code}' "$u/frontfall-next/admin/maintenance")" "404 404"
contient "jeu : la production ne sert pas la préproduction" "$(jeu "$u/frontfall/assets/index-abc.js")" "frontfall /assets/index-abc.js" "frontfall-next"

# Gran Theft Praline : servi par l'application derrière un mot de passe, Caddy impose sa
# politique et le noindex. La CI fournit le hachage du mot de passe d'essai (PRALINE_HACHAGE).
p="$u/praline"
id="nico:${PRALINE_ESSAI:-essai}"
contient "praline : page fermée sans mot de passe" "$(jeu -o /dev/null -w '%{http_code}' "$p")" "401"
contient "praline : ressources fermées sans mot de passe" "$(jeu -o /dev/null -w '%{http_code}' "$p/assets/index-abc.js")" "401"
contient "praline : mauvais mot de passe refusé" "$(jeu -o /dev/null -w '%{http_code}' -u nico:mauvais "$p")" "401"
contient "praline : demande d'identification" "$(jeu -o /dev/null -D - "$p" | tr -d '\r' | grep -i '^www-authenticate:')" "Basic"
contient "praline : ouverte avec le mot de passe" "$(jeu -o /dev/null -w '%{http_code}' -u "$id" "$p")" "200"
attendre "praline : politique du jeu" "style-src 'self'; img-src 'self' data: blob:;" -u "$id" "$p"
attendre "praline en prefetch : politique du jeu" "object-src 'none'" -u "$id" -H "Purpose: prefetch" "$p"
attendre "praline : ressources sous la politique du jeu" "media-src 'self' blob:" -u "$id" "$p/assets/index-abc.js"
contient "praline : politique sans nonce" "$(csp -u "$id" "$p")" "frame-ancestors 'none'" "nonce-essai" "unsafe-inline"
contient "praline : non indexée" "$(jeu -o /dev/null -D - -u "$id" "$p" | tr -d '\r' | grep -i '^x-robots-tag:')" "noindex"
contient "praline : ressources non indexées" "$(jeu -o /dev/null -D - -u "$id" "$p/assets/index-abc.js" | tr -d '\r' | grep -i '^x-robots-tag:')" "noindex"
contient "praline : ressources immuables et privées" "$(jeu -o /dev/null -D - -u "$id" "$p/assets/index-abc.js" | tr -d '\r' | grep -i '^cache-control:')" "private, max-age=31536000, immutable"
# Immeubles photographiés du jeu : même mot de passe, servis par leur conteneur, préfixe retiré.
contient "praline : photos fermées sans mot de passe" "$(jeu -o /dev/null -w '%{http_code}' "$p/photos/presquile-2/ilot-001.glb")" "401"
contient "praline : photos, préfixe retiré, bon conteneur" "$(jeu -u "$id" "$p/photos/presquile-2/ilot-001.glb")" "praline-photos /presquile-2/ilot-001.glb"
contient "praline : photos immuables et privées" "$(jeu -o /dev/null -D - -u "$id" "$p/photos/presquile-2/ilot-001.glb" | tr -d '\r' | grep -i '^cache-control:')" "private, max-age=31536000, immutable"
# En-tête explicite plutôt que -u : curl recopierait l'identifiant dans l'URL de redirection.
contient "praline : barre finale redirigée" "$(jeu -o /dev/null -w '%{http_code} %{redirect_url}' -H "Authorization: Basic $(printf '%s' "$id" | base64)" "$p/")" "301 https://nclsmgr.com:$port/praline"
# Prototype du nouveau moteur : même mot de passe, workers blob: admis, tuiles sur leur conteneur.
n="$u/praline/next"
contient "prototype : page fermée sans mot de passe" "$(jeu -o /dev/null -w '%{http_code}' "$n")" "401"
contient "prototype : tuiles fermées sans mot de passe" "$(jeu -o /dev/null -w '%{http_code}' "$n/tuiles/bellecour/tileset.json")" "401"
attendre "prototype : WebAssembly admis" "script-src 'self' 'wasm-unsafe-eval' https://static.cloudflareinsights.com;" -u "$id" "$n"
attendre "prototype : textures des tuiles lues par blob:" "connect-src 'self' blob: https://cloudflareinsights.com;" -u "$id" "$n"
attendre "prototype : workers du décodeur KTX2" "worker-src 'self' blob:;" -u "$id" "$n"
contient "prototype : ni eval ni script en ligne" "$(csp -u "$id" "$n/assets/index-abc.js")" "frame-ancestors 'none'" "'unsafe-eval'" "unsafe-inline" "nonce-essai"
contient "praline : WebAssembly admis (moteur physique), sans eval" "$(csp -u "$id" "$p")" "script-src 'self' 'wasm-unsafe-eval' https://static.cloudflareinsights.com;" "'unsafe-eval'"
contient "praline : textures des .glb lues par blob:" "$(csp -u "$id" "$p")" "connect-src 'self' blob: https://cloudflareinsights.com;"
attendre "praline : workers du décodeur KTX2" "worker-src 'self' blob:;" -u "$id" "$p"
contient "prototype : non indexé" "$(jeu -o /dev/null -D - -u "$id" "$n" | tr -d '\r' | grep -i '^x-robots-tag:')" "noindex"
contient "prototype : ressources immuables et privées" "$(jeu -o /dev/null -D - -u "$id" "$n/assets/index-abc.js" | tr -d '\r' | grep -i '^cache-control:')" "private, max-age=31536000, immutable"
contient "prototype : tuiles, préfixe retiré, bon conteneur" "$(jeu -u "$id" "$n/tuiles/bellecour/tileset.json")" "praline-tuiles /bellecour/tileset.json"
contient "prototype : tuiles privées" "$(jeu -o /dev/null -D - -u "$id" "$n/tuiles/bellecour/t/00001.glb" | tr -d '\r' | grep -i '^cache-control:')" "private, max-age=86400"
contient "praline : ancienne adresse redirigée" "$(jeu -o /dev/null -w '%{http_code} %{redirect_url}' "$u/jeu/praline-05235164")" "301 https://nclsmgr.com:$port/praline"
contient "praline : anciens fichiers redirigés" "$(jeu -o /dev/null -w '%{http_code} %{redirect_url}' "$u/jeu/praline-05235164/assets/index-abc.js")" "301 https://nclsmgr.com:$port/praline"

# Rien ne nomme le serveur dans la réponse.
reponse=$(curl -sk --noproxy "*" --resolve "nclsmgr.com:$port:127.0.0.1" -o /dev/null -D - "$u/fr/cv" | tr -d '\r')
if printf '%s\n' "$reponse" | grep -qiE '^(server|via):'; then
	echo "ÉCHEC réponse anonyme : $(printf '%s\n' "$reponse" | grep -iE '^(server|via):' | tr '\n' ' ')"
	echecs=$((echecs + 1))
else
	echo "ok réponse sans Server ni Via"
fi

# Hors Cloudflare : rien de ce que le client envoie ne passe, l'IP est celle de la connexion.
corps=$(recus "$port")
contient "X-Middleware-Subrequest retiré" "$corps" "subrequest=|"
contient "CF-IPCountry retiré hors Cloudflare" "$corps" "|pays=|"
contient "X-Client-IP réécrit avec l'IP de la connexion" "$corps" "|ip=" "|ip=|" "203.0.113.7" "198.51.100.9"
contient "X-Nonce retiré" "$corps" "|nonce=|"
contient "politiques de requête retirées" "$corps" "|csp=|csp-ro=" "nonce-essai"

# Depuis une plage de confiance : IP et pays viennent des en-têtes de Cloudflare.
if [ -n "$port_cf" ]; then
	corps=$(recus "$port_cf")
	contient "X-Client-IP tiré de CF-Connecting-IP" "$corps" "|ip=203.0.113.7|"
	contient "CF-IPCountry conservé depuis Cloudflare" "$corps" "|pays=FR|"
	contient "X-Middleware-Subrequest retiré depuis Cloudflare" "$corps" "subrequest=|"
	contient "X-Nonce retiré depuis Cloudflare" "$corps" "|nonce=|"
	contient "politiques de requête retirées depuis Cloudflare" "$corps" "|csp=|csp-ro=" "nonce-essai"
fi

[ "$echecs" -eq 0 ]
