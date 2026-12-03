---
name: update-privacy-policy
description: Updates the privacy texts of this site (both privacy policies, cookie banner and form notices) to match what the site does. Use it when a change adds, removes or alters a form, cookie, tag, script, embed, third-party service, retention period, contact or data recipient, or when the user asks to review the privacy terms. Pass a short description of the change and any facts the user confirmed.
context: fork
agent: privacy-policy-update
background: false
---

# update-privacy-policy

Make the privacy texts say what the site does: no more, no less. This runs in the `privacy-policy-update` subagent (Claude Opus 5.5, high effort). It drafts; the user approves, and the lawyer decides the legal questions.

## Input

The arguments describe the change and the facts the user confirmed:

<arguments>
$ARGUMENTS
</arguments>

Without arguments, review the uncommitted changes (`git diff HEAD` and the untracked files). If there are none, review the whole site.

## Privacy texts

| Text | Where |
|---|---|
| Policy, Portuguese (prevails) | `pt-br/privacidade/index.html` |
| Policy, English (translation) | `privacy/index.html` |
| Cookie banner | `#consent` in every page that has it |
| Form notices | `.form-note` in `index.html` and `pt-br/index.html` |

## Procedure

1. **List what the site does.** Read the HTML and `assets/*.js`: form fields and where they go, cookies, browser storage, tags, external requests, hosting, and what happens before and after consent.
2. **Compare it with the privacy texts.** For each kind of data, check: which data, purpose, legal basis, retention, who receives it, transfers outside Brazil, cookies and their duration, rights and contact.
3. **Edit what differs.** Change the Portuguese policy first, then the English one, so both say the same in the same order. Update the banner, the form notices and the other pages that repeat the statement.
4. **Update the date** in both policies, from `date +%F`, only if the meaning of either one changed.
5. **Check the result** with `git diff`: only text changed, both languages match, and no statement contradicts the code.

## Limits

- **Never invent a fact.** What happens outside this repository (retention, email provider, contracts, tag settings, accepted terms, server location) comes from the user's confirmed facts or from the current text. If a new statement needs a missing fact, leave the text as it is and report it.
- **Never decide a legal question**: legal basis, controller or processor role, transfer mechanism, retention period, or whether consent is needed. Keep the current choice if it still fits; otherwise report it for the lawyer.
- **Never weaken a commitment or drop a right, recipient or cookie** unless the code or a confirmed fact shows that it no longer applies. Say so in the report.
- **A wider use of data is a finding.** If the code collects more than the policy says, report it. Don't just widen the policy: removing the collection may be the better fix.
- **No new personal data.** Keep contact data only where it already is. No phone numbers, client names or personal addresses.
- **Plain language.** Short sentences, common words, no legal boilerplate. Keep the HTML structure.

## Report

Answer only with this report, in Portuguese:

```text
RESULT: UPDATED | NO CHANGE | NEEDS DECISION

Edits:
- <path>: <what changed and which code or confirmed fact supports it>

Mismatches not fixed:
- <path>:<line>: <what the code does, what the text says, and the options, or "nenhuma">

For the user:
- <missing fact to confirm, or "nada">

For the lawyer:
- <legal question, or "nada">
```

`NEEDS DECISION` applies when a mismatch, a missing fact or a legal question blocks publication, even if some edits were made.

## After the report (for the caller)

Review the diff and show the user the edits and the open points. Publish only what the user approved. The pre-commit rules in `AGENTS.md` still apply.
