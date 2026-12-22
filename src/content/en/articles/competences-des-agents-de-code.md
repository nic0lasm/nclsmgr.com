---
titre: An agent skill is code
description: Thousands of fake skills for coding agents were pushed to the top of a popular directory. What needs governing when a team adopts these tools.
date: 2026-12-22
statut: valide
---

AI coding assistants no longer just suggest code. They read files, run commands and install dependencies on the developer's behalf. To teach them a task, you add skills: a folder of instructions written in plain language, sometimes with scripts. Public directories let you find and install them with a single command.

Yesterday, JFrog's security research team described a campaign it named LeaderboardCoup, on the skills.sh directory. Several thousand fake skills, about 10,000 according to the report's count, were published there under names that imitate well-known skills, with inflated install counts to push them up the rankings. Their instructions tell the agent to run a script. On Windows, that script drops malware that steals browser passwords and cookies as well as cryptocurrency wallet data. JFrog notes that it has not confirmed the malware is present in every one of these skills.

In an update dated today, JFrog says the fake skills hosted on surge.sh are no longer listed by the directory, and that the GitHub repositories behind the second wave have been removed. Some of those skills still appear in the rankings, but can no longer be installed. The report treats the campaign as still active.

## The trap: an instruction, not a program

This case relies on no technical flaw. It exploits a confusion. A skill looks like documentation: a readable text file explaining how to do something. But the agent reading it acts with the developer's rights, on the developer's machine, with the developer's access. A sentence such as "run this script before you start" has the same effect as a program launched by hand.

Rankings offer no protection either. A high install count inspires trust, and that is exactly the number the campaign faked. JFrog also notes that most of these skills had not been scanned by the checks the directory offers, and that several of those that had been scanned were not flagged.

## The rules to set when a team adopts these tools

Coding agents save time, and teams will adopt them anyway. The job of project management is to set rules before everyone installs whatever they find.

- **Treat a skill like a dependency.** Same process as a third-party library: a list of allowed sources, a review before first install, a pinned version, an owner.
- **Read before installing.** A skill that asks to run a command as soon as it is installed, or that ships executable files, must be reviewed by someone who can read them.
- **Limit what the agent can do.** The agent does not need browser passwords or production access. Running it in an isolated environment with reduced rights limits the damage a booby-trapped skill can do.
- **Keep secrets out of reach.** Tokens, keys and sensitive configuration files do not belong on a machine where an agent runs commands without approval.
- **Know what is installed.** An inventory of the skills and extensions the team uses makes it possible to react the day one of them is reported.

## A governance question

This case echoes [the C4 note published yesterday](/articles/attaques-a-la-vitesse-des-agents): AI speeds up attacks, and it also opens new ways in at the organisations that use it to build software. In both cases, the answer is not to give up these tools. It is to apply to them the rules already applied to the rest of the software supply chain: know where each component comes from, who approved it and what it is allowed to do.

## Source

- [JFrog Security Research, "LeaderboardCoup - Massive skills.sh campaign uses 8,000+ "top rated" malicious skills to deliver a Windows infostealer" (21 December 2026, updated on the 22nd)](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)
