---
title: "Should I let the game through Windows Firewall?"
linkTitle: "Hosting a game and Windows Firewall"
description: "If nobody can join a game you're hosting, check whether the game needs a temporary firewall exception."
weight: 40
aliases:
  - /network/firewall-and-antivirus-checks/
---

Keep your firewall on. Use the **Public network** (untrusted) profile at the LAN. In Windows 11 you'll find it under **Settings > Network & internet > Ethernet**.

If you're joining someone else's game, [check the address and error message]({{< relref "cant-see-the-server.md" >}}). Don't open ports by trial and error.

## If you're hosting {#hosting}

Check that everyone is trying the right address. Only allow a game you trust, and only if its documentation says it needs incoming connections.

1. Open **Windows Security > Firewall & network protection > Allow an app through firewall**. Select **Change settings**.
2. Find the game and note which boxes are ticked. Add permission only for the active network profile and select **OK**.
3. Ask someone to join. If they can't, restore the original settings now. If they can, restore them when you finish playing. Otherwise the exception will apply on other public networks too.
