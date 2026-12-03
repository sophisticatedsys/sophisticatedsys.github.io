---
name: check-personal-data
description: Verifies that a commit does not leak personal data, secrets or confidential content into this public repository. Checks the staged diff, new files, image metadata, the commit author and the commit message. Must run before every commit; a BLOCK result means do not commit.
context: fork
agent: personal-data-check
---

# check-personal-data

This repository is public: anything committed is published on push and stays in the git history even if deleted later. This check runs **before every commit**, in the `personal-data-check` subagent (Claude Opus 5.5, high effort).

## Inputs

Arguments, if given, are the draft commit message. Without them, check only the content and the author.

## Procedure

1. **Collect what will be committed.**
   - `git status --porcelain`
   - `git diff --cached` (the staged changes). If nothing is staged, review `git diff` and the untracked files instead, and say so in the report.
   - For each new or changed binary file, its path and type (`file <path>`).
2. **Read every added or changed line**, including HTML comments, CSS, front matter, alt text and file names. Look for everything listed in "What counts as a leak".
3. **Check image and document metadata.** For each staged image (PNG, JPEG, WebP, GIF, SVG) or PDF, look for EXIF, XMP, IPTC, PNG text chunks and SVG `<metadata>`: author, owner, software with a user name, GPS position, device serial number, original file path. Use Python with Pillow (`python3 -I`), or `strings -n 6 <file> | grep -iE 'exif|xmp|gps|author|creator|owner|serial|/home/|C:\\\\Users'` when Pillow can't read the file. GPS data is always a BLOCK.
4. **Check the commit author.** Run `git config user.name` and `git config user.email`. A personal mailbox as the author email becomes public on push. Report it as a WARN, and suggest the GitHub noreply address (`<id>+<user>@users.noreply.github.com`) unless the user has chosen to publish that address. The owner has approved one author email for this repository, stored here only as a SHA-256 hash: `967562e120779a9a4bdf809880e32be4340d266d7d5d60a8e82452580dff20f5`. When `printf %s "$(git config user.email)" | sha256sum` gives that hash, the author email is not a finding, so don't report it as a WARN. The WARN applies to any other author email, and the approved address is still a finding in file content, except as listed under "Allowed public data".
5. **Check the draft commit message** (if given) with the same rules as the content.
6. **Report** in the format below.

## What counts as a leak

**BLOCK** (do not commit):

- Personal email addresses, phone numbers, home or mailing addresses of a person.
- Brazilian personal documents and numbers: CPF, RG, CNH, título de eleitor, PIS. Also passport numbers, bank accounts, PIX keys, card numbers.
- Credentials and secrets: API keys, tokens, passwords, private keys, `.env` content, OAuth secrets, SSH config with real hosts, cookies.
- GPS coordinates or other location data in images.
- Names, photos or details of private people (clients, employees, family) who have not agreed to appear on the site.
- Client names, project details or contract terms not approved for publication.
- Content copied from the company's private repositories beyond the public company profile, the palette and the logos, in particular anything under a "proprietário e confidencial" notice that is not marketing copy.
- Local machine details: absolute paths with a user name (`/home/<user>/`, `C:\Users\<user>\`), internal host names, private IPs, VM names.

**WARN** (commit only if the user confirms):

- An author email that looks personal (step 4).
- An email at the company domain that is not a shared role address (`contact@`, `info@`, `sales@`).
- GPG key IDs or fingerprints, SSH host aliases, or tool configs that reveal the local setup.
- Analytics IDs, tracking scripts or third-party embeds that collect visitor data.
- Large binary files whose content you could not inspect.

**Allowed public data** (never flag):

- The company legal and brand names: Sophisticated Software and Hardware Systems LTDA, Sophisticated Systems, Sophisticated Sys, Sophisticated.
- The domains `sophisticatedsys.com` and `sophisticatedsys.github.io`, and the GitHub organization `sophisticatedsys`.
- The official palette, logos and the public company profile and service list.
- GitHub Pages public IPs (`185.199.108.153` to `185.199.111.153`) in docs.
- The text of `.claude/skills/cognitive-ergonomics/SKILL.md` and `.claude/agents/cognitive-ergonomics.md`: the company wrote it and the owner authorized its publication, so text it shares with a private repository is not a finding. This covers only the origin of the text. Every other rule still applies to both files, and a mention of a private repository or of another company project in them is a BLOCK.
- The company CNPJ, `61.769.953/0001-03`.
- The company contact email, only as the published contact address in `index.html`, `pt-br/index.html`, `privacy/index.html`, `pt-br/privacidade/index.html` and `leitor-gmail/index.html`. It is the address whose SHA-256 hash is in step 4: to check a match, hash the address with `printf %s "<address>" | sha256sum`. In any other file, or in a commit message, it is still a finding.
- Public contact data added to this list by the user. Ask the user before adding anything here.

## Report format

```
RESULT: PASS | WARN | BLOCK

Checked: <n> files, <n> images, author, message (yes/no)

Findings:
- [BLOCK|WARN] <path>:<line> — <what was found, with the sensitive value masked, e.g. a***@p***.com> — <how to fix>
```

Mask every sensitive value in the report: never repeat a full email, number, key or path. With no findings, write `Findings: none`.

## After the check (for the caller)

- **BLOCK:** do not commit. Fix the findings, stage again and rerun this skill.
- **WARN:** show the findings to the user and commit only after they confirm.
- **PASS:** commit with `git commit -S`.
- If a leak was already committed, tell the user: removing it needs a history rewrite and, if it was a secret, rotating that secret.
