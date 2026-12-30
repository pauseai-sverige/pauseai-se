# PauseAI Sveriges hemsida

Källkoden och texterna till PauseAI Sveriges hemsida. Sajten byggs med [Astro](https://astro.build), redigeras i [Pages CMS](https://app.pagescms.org) och ligger gratis på GitHub Pages.


- **Sajten:** https://pauseai.se
- **Kontakt:** [sweden@pauseai.info](mailto:sweden@pauseai.info), eller skriv i WhatsApp-gruppen
- **Ansvar:** webbgruppen i PauseAI Sverige. Repot ligger i organisationen [pauseai-sverige](https://github.com/pauseai-sverige) på GitHub.

Vilken dokumentation du behöver beror på vad du ska göra:

| Du vill … | Läs |
| --- | --- |
| lägga upp ett blogginlägg eller ett evenemang | [Lägga upp innehåll](#lägga-upp-innehåll) nedan |
| skriva eller ändra texter om AI-risker och förslaget | [docs/kallor.md](docs/kallor.md): källor, Belagt och ton |
| ändra kod, design eller automatik | [CONTRIBUTING.md](CONTRIBUTING.md) |
| skriva en text utan att ha åtkomst | Skicka den till en redaktör, se [docs/GOVERNANCE.md](docs/GOVERNANCE.md) |
| veta vem som gör vad och vilka regler som gäller | [docs/GOVERNANCE.md](docs/GOVERNANCE.md) |

## Lägga upp innehåll

Du behöver inte kunna koda, men du behöver ett gratis konto på [github.com](https://github.com/signup).

### I Pages CMS

1. Be en ägare att lägga till dig som redaktör, se [docs/GOVERNANCE.md](docs/GOVERNANCE.md#få-åtkomst).
2. Gå till [app.pagescms.org](https://app.pagescms.org) och logga in med GitHub.
3. Välj **pauseai-sverige/pauseai-se**.
4. Välj **Blogg**, **Evenemang**, **Det vi har gjort**, **Läget just nu**, **Lyft fram på startsidan**, **Berättelser** eller **Sidor** i menyn och klicka på **Add an entry** för att skapa något nytt, eller på en befintlig post för att ändra den.
5. Fyll i fälten. Varje fält har en hjälptext.
6. Klicka **Save**. Ändringen syns på sajten efter ett par minuter.

Bra att veta:

- **Sidan kan visa en gammal version i upp till 10 minuter.** Ladda om med Ctrl+Shift+R (Cmd+Shift+R på Mac). Under fliken [Actions](https://github.com/pauseai-sverige/pauseai-se/actions) ser du när publiceringen är klar.
- **Använd rubriknivå 2 och 3** i texten. Sidans titel är redan rubrik 1.
- **Skriv inte HTML i textfältet.** Redigeraren tar bort det när du sparar. Behöver en sida en knapp finns fälten "Knapp, text" och "Knapp, länk".
- **Bilder** sparas i `public/bilder/`. Använd bara bilder vi har rätt att använda, och fråga alltid personer som syns.
- **Evenemang som har varit** flyttas av sig själva till Tidigare natten efter.
- **Evenemang i vår [kalender på Luma](https://luma.com/PauseAI-Sweden)** kommer med på sajten av sig själva, senast natten efter att de lagts upp där, med beskrivningen från Luma. Lägg inte in dem här också. Möten med samma titel visas som en rad i listan, så håll titeln likadan för varje tillfälle. Vill du skriva mer om ett Luma-evenemang än det som syns på sajten: lägg upp det här och klistra in Luma-länken under *Länk*, så visas bara din version.
- **Blogg** är för texter från volontärer: debatt, analys och rapporter från det vi gör. Fyll i *Författare* med namnet personen vill synas med, eller lämna tomt för "PauseAI Sverige". Lägg gärna till en bild, eftersom bloggen visar den som omslag. Texter om AI-risker följer [docs/kallor.md](docs/kallor.md).
- **Det vi har gjort** är listan över våra protester, politikermöten, debattartiklar och liknande. Lägg upp något efter varje insats, gärna med en siffra ("ca 30 deltagare"), bilder och länkar till pressbevakning. Skriv bara siffror vi kan stå för.
- **Läget just nu** är raden med korta notiser på startsidan. Nyast först, och besökaren bläddrar bakåt med *Äldre*. Varje notis har en primärkälla och helst ett id från [Belagt](https://pauseai-sverige.github.io/belagt/). Hämta sakuppgifterna därifrån, följ [docs/kallor.md](docs/kallor.md), och skriv "uppger" när källan är en part. Datumet styr ordningen men sidan visar bara månad och år.
- **Lyft fram på startsidan** är en ruta överst på startsidan för det som är viktigast just nu, till exempel en demonstration eller ett nytt upprop. Den har rubrik, kort text, en knapp och en valfri extra länk. Fältet *Visas till och med* avgör när rutan försvinner av sig själv. Flera rutor kan visas samtidigt, men en i taget syns bäst.
- **Berättelser** är medlemmars egna ord om varför de engagerar sig. Publicera aldrig en berättelse innan personen har godkänt både texten och hur namnet visas, och ta bort den direkt om personen ber om det. Kryssa i *Visa under Möt oss* för kontaktpersoner som vill synas på startsidan.
- **Allt som sparas syns publikt** och finns kvar i historiken. Skriv aldrig in personuppgifter som telefonnummer eller privata e-postadresser.

### Utan Pages CMS

Den som har ett GitHub-konto men inte är medarbetare kan [föreslå ett evenemang i ett formulär](https://github.com/pauseai-sverige/pauseai-se/issues/new?template=evenemang.yml). Förslaget blir en PR som någon i webbgruppen godkänner.

Har du inget GitHub-konto? Skicka evenemanget i WhatsApp-gruppen eller till [sweden@pauseai.info](mailto:sweden@pauseai.info), så lägger någon upp det.

## Automatik

Det här sköter sig självt med GitHub Actions (`.github/workflows/`):

| Vad | När | Vad du märker |
| --- | --- | --- |
| Publicera sajten | Vid varje ändring och varje natt | Ändringen syns efter ett par minuter. |
| Föreslå ett evenemang | När någon fyller i formuläret | En PR med evenemanget. Slå ihop den för att publicera. |
| Påminnelse inför evenemang | Varje morgon | Ett ärende tre dagar innan, med en lista över var evenemanget ska delas. |
| Kontrollera källor | Måndagar | Ett ärende om ett påstående från [Belagt](docs/kallor.md#belagt) som sajten använder har blivit inaktuellt. |
| Länkkontroll | Den 1:a varje månad | Ett ärende om någon länk har slutat fungera. |
| Veckosammanfattning | Måndagar | Ett ärende med en färdig text till WhatsApp, veckans ändringar och kommande evenemang. |
| Kontrollera ändringen | Vid varje PR | En grön eller röd bock som visar om sajten går att bygga. |
| Förhandsvisa ändringen | Vid varje PR från en gren i repot | En kommentar i PR:en med en länk till sajten med ändringen, `pauseai.se/pr-preview/<nummer>/`. Formulären där är på riktigt. |
| Dependabot | En gång i månaden | En PR när Astro eller andra delar har nya versioner. |

Vill du få ärendena som mejl? Klicka **Watch → Custom** uppe till höger i repot och bocka i **Issues** och **Pull requests**.

## Besöksstatistik

Vi räknar besök med [GoatCounter](https://www.goatcounter.com), utan kakor och utan att spara personuppgifter. Statistiken finns på [pauseai-se.goatcounter.com](https://pauseai-se.goatcounter.com). Fråga en ägare om du behöver åtkomst. Siffrorna är något för låga, eftersom annonsblockerare stoppar en del räkningar.

## Ge feedback

Skriv i WhatsApp-gruppen eller [skapa ett ärende](https://github.com/pauseai-sverige/pauseai-se/issues/new) här på GitHub.

## Licens

Texterna delas under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.sv). Många av dem bygger på [PauseAI:s](https://pauseai.info) texter. Se [LICENSE](LICENSE).
