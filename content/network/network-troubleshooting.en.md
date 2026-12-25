---
title: "My PC is offline"
description: "Check whether your PC can reach the LAN start page, the server list and a website outside the venue network."
weight: 10
aliases:
  - /network/ip-setup-basics/
  - /network/wifi-vs-lan/
  - /network/quick-command-reference/
  - /network/networking-basics/
  - /network/how-the-network-works/
---

**Are the people next to you offline too?** Tell an organiser or post in **#support** on Discord. Include your row and what won't load.

## Only my PC is offline

1. Plug the cable at your seat into your PC or Ethernet adapter. If the PC still says the cable is unplugged, tell an organiser.
2. Turn off Wi-Fi on your PC for this test. Open [www.ctrl-alt-gg.hu](https://www.ctrl-alt-gg.hu/). On the LAN you'll see **Spawn**. Seeing the public website instead? That's normal on mobile data. On Ethernet, [check your DNS settings](#dns).
3. Open the [server list](https://servers.ctrl-alt-gg.hu/) and try [Wikipedia](https://en.wikipedia.org/) in another tab.

## Which pages load? {#test}

- **Both.** If the game won't connect, [check the server address]({{< relref "cant-see-the-server.md#missing" >}}). If it's correct but the game still times out, post the server name and error in **#support**.
- **Only one.** Show an organiser which page failed and what the browser said.
- **Neither.** Check the connection status in [Ethernet settings](#dns).

## IP and DNS settings {#dns}

In Windows 11, open **Settings > Network & internet > Ethernet** (or your wired network settings on Windows 10, Linux or macOS). Look for **Automatic (DHCP)** for both IP and DNS. A custom DNS server such as `1.1.1.1` or `8.8.8.8` can prevent local sites from loading.

If either setting is manual, photograph or note down the values so you can restore them at home, then switch to **Automatic (DHCP)**. On a work laptop, check with an organiser before changing anything. If both are automatic and you're still offline, leave the window open and [ask us for help]({{< relref "/help" >}}).
