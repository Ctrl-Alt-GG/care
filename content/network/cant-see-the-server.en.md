---
title: "I can't join the server"
description: "Find the address on the LAN server list or use the error message to work out why you can't join."
weight: 20
aliases:
  - /network/ports-and-game-connections/
  - /software/version-mismatch/
---

## I can't find the server {#missing}

1. On your PC at the LAN, open [Spawn](https://www.ctrl-alt-gg.hu/) and choose [Serverlist](https://servers.ctrl-alt-gg.hu/).
2. Find the game. If there are several servers, ask your friends which one they're on.
3. Copy one full address under **Addresses**, including the port if shown.

If another player is hosting on their PC, ask them for an invite or address. If the server list won't load or shows **Network error!**, [check your connection]({{< relref "network-troubleshooting.md" >}}).

## Where do I paste the address? {#connect}

- In **CS2**, go to **Settings > Game** and enable the [developer console](https://help.steampowered.com/en/faqs/view/4700-D10E-26BE-DDDD). Open the console, type `connect` followed by a space, paste the address and press Enter.
- In **Minecraft Java Edition**, select [Multiplayer > Direct Connection](https://help.minecraft.net/hc/en-us/articles/32899741198989). Paste the address and select **Join Server**.
- In **OpenTTD**, open [Multiplayer](https://wiki.openttd.org/en/Manual/Multiplayer) and choose **Add server**. Paste the address, select the server from the list and click **Join game**.
- In **other games**, look for **Direct Connect**. If you have to pick from a list, clear the filters in the game's server browser and refresh it.

## I can see the server but can't join {#rejected}

- **Wrong version or missing mod.** Ask someone who's already playing which version and mods they're using. Restart the game after making changes.
- **Server full.** Wait for a slot or pick another server.
- **Password required.** Ask the host or, in a tournament, the match admin.
- **Connection timed out.** Ask someone else to try the same address. If they can join, [test your connection]({{< relref "network-troubleshooting.md" >}}). If they can't, [send us the server name and error message]({{< relref "/help" >}}).

[Hosting a game nobody can join?]({{< relref "network-safety.md#hosting" >}})
