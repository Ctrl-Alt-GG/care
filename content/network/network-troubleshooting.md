---
title: "Nincs net a gépemen"
description: "A gépeden nézd meg, hogy a LAN kezdőlapja, a szerverlista és egy külső oldal közül melyik tölt be."
weight: 10
aliases:
  - /network/ip-setup-basics/
  - /network/wifi-vs-lan/
  - /network/quick-command-reference/
  - /network/networking-basics/
  - /network/how-the-network-works/
---

**A melletted ülőknél sincs net?** Szóljatok egy szervezőnek, vagy írjátok meg Discordon a **#support** csatornán, melyik sorban ültök és mi nem tölt be.

## Csak nálam nincs net

1. Dugd be a kábelt a gépedbe vagy az Ethernet-adapterbe. Ha a gép nem érzékeli, szólj egy szervezőnek.
2. Kapcsold ki a gépen a Wi-Fi-t a próba idejére. A [www.ctrl-alt-gg.hu](https://www.ctrl-alt-gg.hu/) címen a **Spawn** nyílik meg, ha a LAN-on vagy. Ha ugyanazt a honlapot látod, mint mobilnetről, [ellenőrizd a DNS-t](#dns).
3. Nyisd meg a [szerverlistát](https://servers.ctrl-alt-gg.hu/) és egy másik lapon a [Wikipédiát](https://hu.wikipedia.org/) is.

## Melyik oldal jön be? {#test}

- **Mindkettő.** Ha a játék nem csatlakozik, [ellenőrizd a szervercímet]({{< relref "cant-see-the-server.md#missing" >}}). Ha a cím jó, de a játék továbbra is időtúllépést jelez, írd meg a szerver nevét és a hibát a **#support** csatornán.
- **Csak az egyik.** Mutasd meg egy szervezőnek, melyik oldal milyen hibát ír ki.
- **Egyik sem.** Nézd meg, mit jelez a gép az [Ethernet beállításainál](#dns).

## IP és DNS beállítása {#dns}

Windows 11-ben a **Gépház > Hálózat és internet > Ethernet** oldalon (más rendszeren a vezetékes hálózat beállításainál) az IP-címnél és a DNS-nél is az **Automatikus (DHCP)** beállítást keresd. Saját DNS-sel (például `1.1.1.1` vagy `8.8.8.8`) előfordulhat, hogy a helyi oldalakat nem éred el.

Ha kézzel beállított címet látsz, fotózd le vagy írd fel, hogy otthon vissza tudd állítani, majd válts **Automatikus (DHCP)** módra. Cégnél használt gépen átállítás előtt kérdezz meg egy szervezőt. Ha mindkét beállítás automatikus, de még sincs net, hagyd nyitva az ablakot, és [szólj egy szervezőnek]({{< relref "/help" >}}).
