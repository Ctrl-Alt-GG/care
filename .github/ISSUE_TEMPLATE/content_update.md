---
name: Content update
about: Correct a guide or record checks before a LAN.
title: "[content] "
labels: content
---

## What does the player need?

<!-- Link the affected page or service. What happened and what should change? -->

Leave private venue details, invitations, barcodes, credentials and personal
reports out of this issue and any screenshots.

## Before the LAN

<!-- For routine edits, omit checks that don't apply. Use one row per test. -->

| Event | Date | Checked by | Page or task | Where tested | Result and follow-up |
|---|---|---|---|---|---|
| | | | | | |

- [ ] Confirm staff identification, the support channel, how to report a concern privately and where to find announcements. Check the printed fallback with the venue uplink unavailable.
- [ ] Have the venue lead check emergency wording, posted address, exits and meeting point. Confirm which details can be public and which belong in the invitation.
- [ ] Check a ticket and enter a team in Lobby, then find the next match in Bracket. Check that the venue screens send players to Lobby for entry and Bracket for results.
- [ ] Open www.ctrl-alt-gg.hu on a wired PC and on mobile data. Confirm the PC gets Spawn and the phone gets the public site. Try Serverlist, TeamSpeak 3, Filehost and Streams from a player seat.
- [ ] Update both languages and run `npm run check:all`. Check the deployed Azure and nginx sites on a phone, including the help QR code, language switch, old links and a missing page.

## After the LAN

- [ ] Remove expired instructions and record questions that came up repeatedly.
