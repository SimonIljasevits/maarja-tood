# Kalendri funktsionaalsuse juhend ja UX-heuristika

**Alus:** Figma vaade *„Kõik sündmused“* (`sündmused`, `node-id=63-1284`)  
**Eesmärk:** Sulgeda disaini funktsionaalsed lüngad enne arendust, et arendaja ei peaks loogikat oletama.

---

## 1. Kalendri põhiloogika

- **Kuvatavad päevad:** Kalender kuvab **kõiki kuu päevi** (esmaspäevast pühapäevani, 7-veeruline võrgustik), sh eelmise ja järgmise kuu äärmised päevad tuhmima tekstiga.
- **Kuupäevale klikkimine:**
  - Kuupäevale klikkides filtreeritakse vasakul olev ürituste nimekiri **ainult selle päeva üritustele**.
  - Kui kasutaja klikib juba valitud kuupäevale uuesti (või vajutab nupule *„Näita kõiki üritusi“*), filter tühistatakse ja kuvatakse taas kõik tulevased üritused.
- **Kui valitud kuupäeval üritusi ei ole:**
  - Vasak paneel **ei jää tühjaks** ega hüppa automaatselt teisele päevale.
  - Kuvatakse selge tühi olek: *„Sellel kuupäeval üritusi ei ole“* koos nupuga *„Kuva kõik tulevased üritused“*.
- **Tänane päev vs. valitud päev:**
  - **Tänane päev** on alati eraldi esile tõstetud (nt lilla kontuur/ääris `#3E1B86` ja paks kiri), et see ei läheks segamini kasutaja valitud päevaga.
  - **Valitud päev** (aktiivne filter) on täidetud tumelilla taustaga (`#3E1B86`) ja valge tekstiga.
  - **Vaikimisi olek lehele tulles:** ühtegi kuupäeva filtrit pole aktiivne — vasakul kuvatakse kõik tulevased üritused kronoloogilises järjekorras (alates tänasest).

---

## 2. Ürituste kuvamise reeglid (vasak paneel)

- **Kogus ja laadimine:**
  - Lehel kuvatakse vaikimisi kuni **10 üritust** (2 esiletõstetud *featured* kaarti üleval + kuni 8 kompaktset rida all).
  - Kui üritusi on rohkem, kuvatakse all nupp **„Näita rohkem (X)“**, mis laeb juurde järgmised üritused. Kui kõik on kuvatud, nupp peidetakse.
- **Järjekord:**
  - Üritused on sorteeritud **algusaja järgi kasvavalt** (lähim tulevane üritus kõige ees).
  - *Featured* kaardid on esiletõstetud sündmused (nt admini poolt märgitud), kuid ka nende sees kehtib kronoloogiline järjekord.
- **Mitmepäevased üritused:**
  - Kalendris kuvatakse täpp **igal päeval**, mil üritus kestab (alguspäevast lõpupäevani).
  - Ürituste nimekirjas kuvatakse kuupäevavahemik (nt `07–09 OKT`), et kasutaja näeks kohe kestust.

---

## 3. Kuude ja navigeerimise loogika

- **Kuu vahetamine (`< Oktoober 2025 >`):**
  - Kuu vahetamine muudab ainult kalendrivõrgustikku ja selle täppe; vasakpoolne üldine tulevaste ürituste nimekiri **säilib**, kuni kasutaja klikib konkreetsel kuupäeval.
  - Kui eelnevalt oli valitud konkreetne kuupäev teisest kuust, siis kuu vahetamisel see kuupäevafilter tühistatakse.
- **Liikumine minevikku ja tulevikku:**
  - Tulevikku saab liikuda piiramatult.
  - Mineviku kuudesse saab liikuda (nt kuni 12 kuud tagasi), kuid möödunud päevad on kalendris visuaalselt tuhmimad.
- **Kuu ilma üritusteta:**
  - Kalender kuvab tavalise kuuvaate ilma täppideta. Kui kasutaja klikib mõnele päevale, kuvatakse tühja oleku teade (*„Sellel kuupäeval üritusi ei ole“*).

---

## 4. Visuaalsed tähised kalendris

- **Täpid kuupäevade all:**
  - **Sinakasroheline (cyan/teal) täpp** = sellel päeval toimub vähemalt 1 aktiivse kuu üritus.
  - **Hall täpp** = eelmise/järgmise kuu äärepäeval toimub vähemalt 1 üritus.
  - Mitme ürituse korral jääb ikkagi **üks täpp** (visuaalse puhtuse hoidmiseks), täpse arvu näeb päevale klikkides.
- **Tumelilla taust (`#3E1B86`):**
  - Tähendab alati **kasutaja klikitud aktiivset kuupäevafiltrit** (mitte tänast päeva).

---

## 5. Tühjad olekud (Empty States)

| Olukord | Kuvatav teade ja tegevus |
| :--- | :--- |
| **Valitud päeval pole üritusi** | *„Valitud kuupäeval üritusi ei ole.“* + nupp **„Kuva kõik üritused“** |
| **Kuu ilma üritusteta** | Kalendri all lühike info: *„Selles kuus üritusi ei ole.“* |
| **Süsteemis pole üldse tulevasi üritusi** | *„Hetkel ei ole ühtegi tulevast üritust. Tule peagi tagasi!“* |

---

## 6. Disainis tuvastatud lüngad ja parandusettepanekud

1. **Tänase päeva ja valitud päeva eristamine:** Figmas on ainult üks lilla ruut (`22`). Tuleb lisada eraldi stiil tänasele päevale (nt lilla kontuur).
2. **Filtri tühistamise võimalus:** Kui kasutaja valib kuupäeva, peab tekkima selge nupp või filter-kiip (nt `22. oktoober ×`), millega saab naasta kõigi ürituste vaatesse.
3. **Kellaaeg *featured* kaartidel:** Kompaktsetel ridadel on kellaaeg olemas (`09.00`), aga *featured* kaartidel puudub — soovitus lisada kellaaeg ka *featured* kaardile ühtluse huvides.
4. **Andmete kronoloogia:** Prototüübis on kuupäevad läbisegi (`07 OKT`, `24 OKT`, `05 NOV`, `24 OKT`). Arenduses tuleb tagada range kronoloogiline sorteerimine.
