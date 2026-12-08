# Head ja halvad UX/UI näited

---

## OSA 1: 10 halba UX/UI näidet (kasutajatõrked)

1. **Küpsiste (Cookie) bänner, mis katab terve ekraani ja peidab „Keeldu“ nupu** *(nt paljud uudisteportaalid: Delfi, Postimees jt)*
   - **Mis on halb:** Kasutaja ei saa sisu lugeda enne, kui klikib „Nõustu“, ning „Keeldu“ on peidetud mitme kliki taha („Halda valikuid“ → keri alla → „Salvesta“).
   - **Kuidas parandada:** Anda kohe esimesel vaatel kaks võrdse kaaluga nuppu: **„Nõustu“** ja **„Keeldu“**.

2. **Paroolinõuete näitamine alles pärast „Esita“ vajutamist** *(nt vanemad e-poed ja riigiasutuste vormid)*
   - **Mis on halb:** Kasutaja mõtleb parooli välja, vajutab „Registreeru“ ja saab alles siis punase veateate, et paroolis peab olema suurtäht, number ja erimärk.
   - **Kuidas parandada:** Kuvada paroolinõuded kohe välja all ja märkida need reaalajas roheliseks, kui tingimus on täidetud.

3. **Vormi tühjendamine pärast veateadet** *(nt mõned vanemad broneerimis- ja kontaktivormid)*
   - **Mis on halb:** Kui ühes väljas on viga (nt vale telefoninumber), siis leht laeb uuesti ja kustutab kõik ülejäänud juba sisestatud andmed.
   - **Kuidas parandada:** Säilitada kõik sisestatud väljad ja tõsta esile ainult vigane väli.

4. **Väike või raskesti tabatav sulgemisnupp (`×`) hüpikaknas** *(nt reklaami- ja uudiskirja modaalid)*
   - **Mis on halb:** Sulgemisnupp on pisike, madala kontrastiga või ilmub alles 5 sekundi pärast, mis tekitab frustratsiooni eriti mobiilis.
   - **Kuidas parandada:** Teha `×` nupp piisavalt suureks (vähemalt `44×44px`), suure kontrastiga ja lubada sulgeda ka taustale klikkides või `Esc`-klahviga.

5. **Konto kustutamise või tellimuse tühistamise peitmine („Dark Pattern“)** *(nt mõned voogedastus- ja uudisteplatvormid)*
   - **Mis on halb:** Liitumine käib 1 klikiga, aga tühistamiseks peab läbima 5–6 sammu, lugema hirmutavaid hoiatusi või helistama klienditoele.
   - **Kuidas parandada:** Teha tellimuse tühistamine sama lihtsaks ja selgeks kui liitumine (1–2 klikki konto seadetes).

6. **Hinna ootamatu suurenemine kassas (peidetud tasud)** *(nt mõned lennufirmade ja piletikeskkondade lehed)*
   - **Mis on halb:** Esilehel kuvatakse soodne hind, aga viimases makseetapis lisanduvad „teenustasu“, „broneerimistasu“ või „pagasitasu“.
   - **Kuidas parandada:** Näidata koguhinda (koos kõigi kohustuslike tasudega) kohe algusest peale.

7. **Automaatselt mängima hakkav heli/video** *(nt mõned meedia- ja reklaamilehed)*
   - **Mis on halb:** Lehe avamisel hakkab video kõva heliga mängima ja kasutaja peab kiiresti otsima, millisel vahelehel heli tuleb.
   - **Kuidas parandada:** Vaikimisi hoida automaatsed videod vaigistatuna (*muted*) või lasta kasutajal ise `Play` vajutada.

8. **Halb kontrast (helehall tekst valgel taustal)** *(nt mitmed minimalistlikud disainiportfooliod)*
   - **Mis on halb:** Tekst on raskesti loetav, eriti päikesevalguses või nõrgema nägemisega kasutajatele.
   - **Kuidas parandada:** Järgida WCAG kontrastsusnõudeid (tavatekstil vähemalt `4.5:1`).

9. **Katkematu lõputu kerimine (*infinite scroll*) lehel, kus on oluline jalus** *(nt mõned e-poed)*
   - **Mis on halb:** Kasutaja üritab jõuda jalusesse (et leida kontakt või tagastustingimused), aga leht laeb pidevalt uusi tooteid juurde ja jalus hüppab eest ära.
   - **Kuidas parandada:** Kasutada leheküljenumbreid või nuppu **„Lae rohkem“**, et kasutaja kontrolliks laadimist.

10. **Arusaamatud veateated („Viga 500“ või „Midagi läks valesti“)** *(nt paljud veebirakendused)*
    - **Mis on halb:** Kasutaja ei saa aru, kas viga on tema internetis, sisestatud andmetes või serveris, ega tea, mida edasi teha.
    - **Kuidas parandada:** Anda inimkeelne selgitus ja järgmine samm (nt *„Makse ei õnnestunud. Kontrolli kaardi andmeid või proovi teist panka.“*).

---

## OSA 2: 3 head UX/UI näidet (märkamatult sujuv kogemus)

1. **Google Search (`google.com`)**
   - **Mis on hea:** Kursor on kohe otsingukastis, leht laeb hetkega, puudub igasugune visuaalne müra ning automaatsed soovitused ja õigekirjaparandus (*„Kas mõtlesite...“*) aitavad ka siis, kui kasutaja teeb trükivea.

2. **Bolt / Wolt (tellimise ja jälgimise vaade)**
   - **Mis on hea:** Kogu protsess (aadressi leidmine → valik → makse → reaalajas kaart) on ehitatud nii, et kasutaja ei pea midagi üle küsima. Reaalajas olekuriba (*„Tellimus kinnitatud → Valmistamisel → Kuller teel“*) annab täieliku kindlustunde.

3. **Apple / Stripe maksevorm (`stripe.com`)**
   - **Mis on hea:** Kaardinumber vormindub automaatselt neljakaupa, tuvastab kohe kaardi tüübi (Visa/Mastercard), hüppab pärast kuupäeva sisestamist automaatselt CVC-väljale ja annab kohe selge tagasiside ilma lehte uuesti laadimata.
