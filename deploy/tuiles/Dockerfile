# Tuiles 3D du prototype de Gran Theft Praline : photomaillage 2023 de la Métropole de Lyon
# (Licence Ouverte 2.0), converti pour le jeu. Fichiers statiques servis à Caddy, qui les publie
# sous /praline/next/tuiles/ derrière le mot de passe du jeu (deploy/Caddyfile).
# Le dossier contenu/ est produit par le workflow « Tuiles de Praline », jamais commité.
FROM caddy:2-alpine@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0
LABEL org.opencontainers.image.source="https://github.com/nic0lasm/nclsmgr.com"
LABEL org.opencontainers.image.description="Tuiles du photomaillage 2023 de la Métropole de Lyon pour Gran Theft Praline"
LABEL org.opencontainers.image.licenses="etalab-2.0"
COPY Caddyfile /etc/caddy/Caddyfile
COPY contenu /srv
USER 65534:65534
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s CMD wget -q --spider http://127.0.0.1:8080/sante || exit 1
