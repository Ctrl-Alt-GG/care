---
description: Answer a player's support question in Hungarian and English
mode: agent
---

# Answer a LAN question

A player asks "${input:question}". Read [AGENTS.md](../../AGENTS.md) and the
[content rules](../instructions/content-bilingual.instructions.md).

1. Search both languages for the symptom and the task. If a guide already
   covers it, improve that pair and link to the relevant step.
2. Check that `${input:section}` appears in `mainSections` in `hugo.toml`.
   Use a short, unused kebab-case slug. Check old aliases too.
3. Write the Hungarian guide in `content/${input:section}/${input:slug}.md`.
   Give it a title a player would recognise, a one-sentence description and a
   free weight near related guides. Lead with the first safe action. Say what
   the player should see next and when to stop and get help.
4. Write the matching `.en.md`. Check the steps against the actual controls in
   each language. Leave out unconfirmed event details and flag them for review.
5. Run `npm run check:all`. Follow the steps on a phone in both languages.
   Report what passed and what still needs testing at the venue.
