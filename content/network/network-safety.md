---
title: "Mit engedjek át a Windows tűzfalán?"
linkTitle: "Saját szerver és a Windows tűzfala"
description: "Ha a többiek nem tudnak belépni a szerveredre, a tűzfal kikapcsolása nélkül is adhatsz engedélyt a játéknak."
weight: 40
aliases:
  - /network/firewall-and-antivirus-checks/
---

Hagyd bekapcsolva a tűzfalat. A LAN-on a **Nyilvános hálózat** (nem megbízható) profilt használd. Windows 11-ben ezt a **Gépház > Hálózat és internet > Ethernet** oldalon találod.

Ha te csatlakoznál más szerveréhez, [ellenőrizd a szervercímet és a hibaüzenetet]({{< relref "cant-see-the-server.md" >}}). Ne nyiss meg találomra portokat.

## Ha te indítottad a szervert {#hosting}

Először nézzétek meg, hogy a többiek jó címre próbálnak-e csatlakozni. Csak olyan programot engedj át, amit ismersz, és amelynek a leírása szerint bejövő kapcsolatokat kell fogadnia.

1. Nyisd meg a **Windows biztonság > Tűzfal és hálózatvédelem > Alkalmazás átengedése a tűzfalon** ablakot. Kattints a **Beállítások módosítása** gombra.
2. Keresd ki a játékot, és jegyezd meg, melyik négyzetben van pipa. Csak az éppen használt hálózati profilhoz adj engedélyt, majd kattints az **OK** gombra.
3. Kérj meg valakit, hogy próbáljon belépni. Ha nem sikerül, most állítsd vissza az eredeti beállítást. Ha sikerül, játék után állítsd vissza, különben más nyilvános hálózaton is érvényben marad a kivétel.
