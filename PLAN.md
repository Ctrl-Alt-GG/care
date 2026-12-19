# Care review and release plan

Reviewed [the December site](https://github.com/Ctrl-Alt-GG/care/commit/fc1425fc236a5dc8b0a68985e59f7a2c8b78ca34)
on 18 December 2026. A player scanning the help QR code had to open another
page to choose a problem. The first step for a lost connection sent them to
an undated outage report.

## Changes in this revision

- [x] Remove both incident pages and their links. Send shared outages straight
  to staff. Keep the two deleted URLs at 404.
- [x] Keep the [home page](layouts/home.html) to one column with the LAN
  start page, shortcuts for joining a game and finding teammates, six common
  problems and a staff contact note. List the other guides in their sections.
- [x] Consolidate the original 45 guide pairs into 19. Move contact details to [Help](content/help/_index.md),
  power requirements to [packing](content/hardware/what-to-bring.md) and
  finding players to [arrival](content/logistics/first-hour-timeline.md).
  Redirect the other 50 retired URLs in the original language.
- [x] Remove fictional support conversations, guessed timetables, stale
  screenshots and shared credentials. Check venue claims against the
  [FAQ](https://www.ctrl-alt-gg.hu/qa/) and [house rules](https://www.ctrl-alt-gg.hu/stuff/).
  Check [emergency calls](https://www.police.hu/hu/112) and
  [firewall exceptions](https://support.microsoft.com/en-us/windows/security/firewall/risks-of-allowing-apps-through-windows-firewall)
  against the published instructions.
- [x] Check ticket status and team changes against Lobby. Check match and
  stream controls against Bracket and Streams. Use the event announcement
  for team sizes and deadlines.
- [x] Add 18 [Lobby guides](content/lobby/) in both languages and link the
  existing ticket and tournament pages from the section. Capture the player
  screens with fictional accounts in a local copy of
  [Lobby](https://github.com/Ctrl-Alt-GG/lobby/tree/dd33cef25710bc527c6f9e1eedf6c8658ac951f3).
- [x] Have Hugo build Tailwind and use one [template](layouts/all.html) for
  guides and sections. Remove blog navigation and remote fonts, restore the
  favicon and Azure configuration, and check the build before uploading it.

## Local checks

- [x] Run `npm run check:all` for translations, links, fragments, redirects,
  assets and error pages.
- [x] Serve the image locally. Check all 90 pages at 320, 360, 768, 1024 and 1280 px
  in Chromium with JavaScript disabled and external requests blocked. Try the
  menu by keyboard, the six home links, both 404 pages and all redirects.
- [x] Check both A4 previews. Each home page fits on one sheet.
- [x] Test an accepted tournament entry in the local Lobby database. The
  entry survives when the captain declines an application. It is withdrawn
  when the applicant withdraws, the captain accepts them, a member leaves
  or the captain removes a member.

## Before the next LAN

- [ ] Check whether the former Filehost login was intended for public use.
  Rotate it if it was private. Older revisions still contain it.
- [ ] Run the [event checklist](.github/ISSUE_TEMPLATE/content_update.md)
  against the deployed sites, with an attendee account and from a player seat.
  Fill in the printed sheets and try them with the uplink down.
