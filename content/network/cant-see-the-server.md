---
title: "Nem tudok csatlakozni a szerverhez"
description: "A Spawn szerverlistájáról másold ki a címet, és nézd meg, mit tehetsz, ha a játék nem enged be."
weight: 20
aliases:
  - /network/ports-and-game-connections/
  - /software/version-mismatch/
---

## Nem látom a szervert {#missing}

1. A gépeden nyisd meg a [LAN kezdőlapját](https://www.ctrl-alt-gg.hu/), és kattints a [Serverlist](https://servers.ctrl-alt-gg.hu/) gombra.
2. Keresd ki a játékot. Ha több szerver is van, kérdezd meg a többiektől, melyiken játszanak.
3. Az **Addresses** alatt másold ki az egyik címet. Ha portszám is van a végén, azt se hagyd le.

Ha a lista nem tölt be, vagy **Network error!** jelenik meg rajta, [ellenőrizd a kapcsolatot]({{< relref "network-troubleshooting.md" >}}). Ha egy játékos a saját gépén indított szervert, tőle kérj meghívót vagy címet.

## Hová írjam a címet? {#connect}

- **CS2-ben** a játék beállításainál engedélyezd a [fejlesztői konzolt](https://help.steampowered.com/hu/faqs/view/4700-D10E-26BE-DDDD). Nyisd meg a konzolt, írd be, hogy `connect`, üss egy szóközt, illeszd be a címet, majd nyomj Entert.
- **Minecraftban** a Java Editiont indítsd el. A többjátékos menüben válaszd a [közvetlen csatlakozást](https://help.minecraft.net/hc/en-us/articles/32899741198989), és illeszd be a címet.
- **OpenTTD-ben** a [Hálózati játék](https://wiki.openttd.org/hu/Manual/H%C3%A1l%C3%B3zati%20j%C3%A1t%C3%A9k) menüben kattints a **Szerver hozzáadása** gombra. Illeszd be a címet, majd válaszd ki a szervert a listából, és kattints a **Csatlakozás** gombra.
- **Más játékban** keresd a **Direct Connect** lehetőséget. Ha csak listából választhatsz, töröld a szűrőket, és frissítsd a listát.

## Látom a szervert, de nem enged be {#rejected}

- **Más a verzió vagy hiányzik egy mod.** Kérdezd meg valakitől, aki már bent van, milyen verzióval és milyen modokkal játszik. Ha bármin változtatsz, indítsd újra a játékot.
- **Megtelt a szerver.** Várj, amíg felszabadul egy hely, vagy válassz másik szervert.
- **Jelszót kér.** Attól kérd el, aki a szervert indította. Versenyen szólj a meccs adminjának.
- **Időtúllépés (Connection timed out).** Kérj meg valakit, hogy próbáljon meg ugyanarra a szerverre csatlakozni. Ha neki sikerül, [teszteld a kapcsolatodat]({{< relref "network-troubleshooting.md" >}}). Ha neki sem, [írd meg nekünk a szerver nevét és a hibát]({{< relref "/help" >}}).

[Te indítottad a szervert, és senki sem tud belépni?]({{< relref "network-safety.md#hosting" >}})
