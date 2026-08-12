# Website Implementation Brief — Stomatološka ordinacija KRUNICA, Ćuprija

**Datum izrade istraživanja:** avgust 2026.

---

## 1. Uloga

Deluješ kao senior product designer, UX arhitekta, UI dizajner, frontend inženjer i SEO-svesni web developer.

Od tebe se očekuje **implementacija**, ne samo predlog. Rezultat rada je funkcionalan, gotov veb-sajt.

---

## 2. Tip projekta

**NOVI VEBSAJT** (NEW WEBSITE).

Kompanija **nema pravi veb-sajt**. Jedini postojeći domen `krunica.ls.rs` je automatski generisana stranica iz registra (podaci o firmi + reklame), koju niko ne uređuje i koja se **ne koristi kao baza** za novi sajt. Ne postoji ništa što treba sačuvati, preusmeravati ili migrirati sa postojećeg sajta — nema starih URL-ova, nema SEO vrednosti, nema brend assets.

Repozitorijum projekta (`/home/ivanst/projects/krunica`) je **prazan** — gradi se od nule.

---

## 3. Podaci o kompaniji (provereni)

| Stavka | Vrednost |
|---|---|
| Puni pravni naziv | Preduzetnik ZUBNA ORDINACIJA KRUNICA RAJKA KNEŽEVIĆ PR ĆUPRIJA |
| Brend ime | Stomatološka ordinacija KRUNICA |
| Delatnost | Stomatološka praksa (šifra 8623) |
| Adresa | Kneza Miloša 53, 35230 Ćuprija, Srbija (Pomoravski okrug) |
| Rad od | 30.10.1995. (preko 30 godina iskustva) |
| Vlasnik / kontakt osoba | Rajka Knežević |
| PIB | 101369316 |
| Matični broj | 51624955 |
| Telefoni (verifikovani) | 035/476-977 (fiksni), 063/867-74-71 (mobilni, registar), 061/392-563 (mobilni, Instagram bio) |
| Email | knezcuprija@gmail.com |
| Status | Aktivan, nije u blokadi, nema poreski dug (jun 2026, companywall.rs) |
| Račun | Raiffeisen banka (od 2023.) |

**Digitalno prisustvo (kompletno):**

- **Instagram:** `@ordinacijakrunica` — aktivan profil (redovne objave od 2024. do juna 2026.), ~319 pratilaca, 37 objava. Bio: „Stomatološka ordinacija KRUNICA ☎️ 061/392-563 Kompletne stomatološke usluge 🦷". Highlight-ovi: „📍Ordinacija", „Aligneri", „🦷".
- **Google Maps profil:** „Krunica", 3,3★ (12 recenzija), telefon +381 35 476977, adresa Kneza Miloša, Ćuprija. **Profil nije vlasnički preuzet (unclaimed)**, radno vreme netačno prikazano kao „otvoreno 24h", nema veb-sajta. Struktura recenzija: 7×5★ + 5×1★. Pozitivne recenzije su većinom **nove** (npr. 5★ pre 4 dana, pre 2 meseca, pre 3 meseca); negativne su starije (5 godina) ili se odnose na netačno radno vreme (pre 2 meseca) i bol tokom vađenja zuba (pre 9 meseci).
- **Nema Facebook stranicu** (nije pronađena).
- Imenici sa osnovnim podacima: planplus.rs, ordinacije.info, kompanije.net, mojakompanija.com, companywall.rs, hipokratija.rs, roditeljsrbija.com, zubari.cu.rs.

**Usluge — dostupni dokazi:**
- Instagram bio: „Kompletne stomatološke usluge" (sve stomatološke usluge na jednom mestu).
- Instagram highlight „Aligneri" — pružaju ortodontsku terapiju **alignerima** (prozirne udlage).
- Kategorija na planplus.rs: „Popravka zuba".
- Naziv ordinacije „Krunica" asocira na zubne krunice (protetika).
- Tržišni standard u mestu (ostale ordinacije nude): dijagnostika/pregledi, popravka zuba (plombe), protetika (krune, mostovi, proteze), estetska stomatologija (izbeljivanje, fasete), oralna hirurgija (vađenje zuba), parodontologija, ortodoncija, implantologija, rendgen dijagnostika.

> **NAPOMENA:** Tačan spisak usluga i radno vreme mora potvrditi klijent (vlasnica Rajka Knežević). Ne izmišljaj usluge koje nisu dokazane. Usluge u nastavku se prikazuju kao predlog koji klijent treba da potvrdi — u kodu ih označi kao „potvrđeno od klijenta: NE" dok se ne provere.

---

## 4. Procena postojećeg digitalnog prisustva

Pošto je projekat NOVI sajt, ne postoji „Keep / Improve / Remove" lista za stari sajt. Umesto toga, stanje digitalnog prisustva:

- **Ne postoji sajt** — tržište vidi samo Instagram i (nepreuzet) Google profil sa pogrešnim radnim vremenom. Ovo je glavni problem.
- **Netačno radno vreme na Google profilu** direktno stvara negativne recenzije (jedna 1★ recenzija iz juna 2026. upravo zbog toga). Novi sajt mora tačno i vidljivo prikazati radno vreme, a klijentu se preporučuje da ispravi i preuzme Google profil (van obima veb-sajta, staviti u napomene).
- **Instagram je živ i pozitivan** — sajt treba da ga poveže (ikona + link) i da može da ga koristi kao izvor fotografija koje vlasnica sama objavljuje.
- **Reputacija**: recenzije su polarizovane (7×5★, 5×1★), ali su najnovije pozitivne. Sajt ne sme izmišljati recenzije; umesto toga omogući odlazak na postojeći Google profil i vidljivo prikaži istinito agregatno stanje ako ga klijent potvrdi.

---

## 5. Poslovni ciljevi

1. **PRIMARNA KONVERZIJA:** Poziv telefonom / zakazivanje pregleda. Ciljna publika u Srbiji (pogotovo starija) zakazuje pozivom; telefon mora biti uvek dostupan (header, hero, sticky mobilna traka, footer).
2. **SEKUNDARNE KONVERZIJE:**
   - Slanje upita/kontakt forme (za zakazivanje putem poruke).
   - Odlazak na Instagram profil (pratilac / društveni dokaz).
   - Google Maps uputstvo („Kako do nas") — lokalni dolazak.
3. **Zadaci koji nisu direktna konverzija ali podržavaju cilj:**
   - Izgradnja poverenja: 30+ godina iskustva, kompletne usluge, bezbolan i pažljiv pristup.
   - Poboljšanje lokalnog SEO: „stomatolog Ćuprija", „zubar Ćuprija", „stomatološka ordinacija Ćuprija", „zubna ordinacija Krunica".
   - Pozicioniranje kao porodične, lične ordinacije sa višedecenijskim iskustvom — za razliku od premium „Hollywood smile" pozicioniranja glavnog konkurenta.

---

## 6. Ciljni korisnici

### A. Lokalni pacijenti svih uzrasta (primarni)
- **Namera:** bol, problem sa zubom, preventivni pregled, lečenje.
- **Pitanje:** „Da li me primaju brzo, da li je bezbedno, gde je ordinacija, koje je radno vreme?"
- **Poverenje:** iskustvo (30 godina), jasna lokacija, radno vreme, mogućnost direktnog poziva.
- **Željena akcija:** poziv → zakazivanje.

### B. Pacijenti koji traže estetske/ortodontske usluge (aligneri, krunice)
- **Namera:** poravnanje zuba, estetika osmeha, protetika.
- **Pitanje:** „Da li rade alignere? Koliko traje terapija? Koliko košta?"
- **Poverenje:** prikaz usluge sa objašnjenjem procesa, pre/posle fotografije ako ih klijent obezbedi.
- **Željena akcija:** upit preko forme ili poziv.

### C. Roditelji (dovode decu)
- **Namera:** prvi pregledi dece, dečija stomatologija, strah od zubara.
- **Pitanje:** „Da li umeju sa decom? Da li je bezbolno?"
- **Poverenje:** ton sajta (topao, smirujući), porodična orijentacija, iskustvo.
- **Željena akcija:** poziv / upit.

### D. Pacijenti iz okolnih mesta (Jagodina, Paraćin, sela opštine)
- **Namera:** usluga koja opravdava dolazak (kvalitet, cena, termin).
- **Pitanje:** „Gde je tačno ordinacija, ima li parkinga, koji su termini?"
- **Poverenje:** kontakt, mapa, radno vreme, usluge.
- **Željena akcija:** poziv + uputstvo.

> Ključni strah koji sajt mora umanjiti: bol tokom intervencije i higijena. Sajt tonom i sadržajem mora komunicirati pažnju, profesionalnost i savremen pristup.

---

## 7. Pozicioniranje i poruke

**Centralna vrednosna ponuda:**
> „Stomatološka ordinacija Krunica u Ćupriji — preko 30 godina brige o osmehu cele porodice. Kompletne stomatološke usluge na jednom mestu, od preventivnih pregleda i lečenja, do protetike, estetske stomatologije i alignera."

**Hijerarhija komunikacije (hero → dalje):**
1. Ko smo: Stomatološka ordinacija Krunica, Ćuprija.
2. Zašto mi: 30+ godina iskustva, kompletne usluge, pažljiv i bezbolan pristup.
3. Šta radim sada: pozovi / zakaži pregled (primarni CTA).
4. Dokaz: lokacija, radno vreme, Instagram, iskustvo.

**Ton:** topao, jasan, stručan, ali ljudski. Bez marketinškog naduvavanja. Srpski jezik (latinica), prirodni lokalni vokabular.

**Ključni dokazi (samo istiniti):**
- 30+ godina u kontinuitetu (od 1995.).
- Kompletne usluge u jednoj ordinaciji (bio na Instagramu).
- Aligneri (highlight na Instagramu).
- Aktivan Instagram sa realnim radovima.
- Poverenje generacijama — porodična ordinacija (inferencija na osnovu 30 godina; predloži tekst, klijent potvrđuje).

**Objektivi koje treba odgovoriti:**
- „Boli li?" → ton i sadržaj o pažljivom, bezbolnom pristupu i modernoj anesteziji.
- „Koliko košta?" → FAQ / poziv; cene nisu javne — NEMOJ ih izmišljati. Može se dodati stavka „cene na upit / nakon pregleda".
- „Koje je radno vreme?" → mora biti vidljivo i tačno (klijent potvrđuje).
- „Da li ste i dalje na istoj adresi?" → 30 godina na istoj lokaciji (Kneza Miloša 53).

---

## 8. Konkurentska prilika

**Konkurenti u Ćupriji (stanje avgust 2026.):**

| Ordinacija | Sajt | Google | Instagram | Pozicioniranje |
|---|---|---|---|---|
| **Garep** (Bulevar VJ 16) | da — garep.rs (WordPress šablon) | 5,0★ / 52 rec. | 3,7K pratilaca | Premium: „Hollywood Smile & Premium implanti", „Osmeh koji vraća samopouzdanje" |
| **Nešić** (Karađorđeva 78) | da — ordinacijanesic.rs (WordPress) | 5,0★ / 12 rec. | — | „27 godina u službi vašeg zdravlja", tim, sertifikati |
| **NIS** (Dr Voje Subotića 11) | ne | 4,5★ / 17 rec. | da | klasična |
| **Vivo Dent Plus** (centar) | ne | — | — | klasična, FB |
| **Prima Dental** | ne | — | da | bolesti zuba, hirurgija, protetika, parodontologija, ortodoncija, implantologija, rendgen |

**Zapažanja o konkurenciji (dokazano):**
- **Garep** je najjači digitalno: sajt, aktivne društvene mreže, 5,0★ sa 52 recenzije. Ali njegova stranica „Naši radovi" sadrži **lažne demo recenzije na engleskom** (iz WordPress šablona: „Dr. Patel", „Jessica M." itd.) — to je slabost: šablonski sajt bez lokalnog autentičnog sadržaja. Cenovnik stranica je prazna (theme placeholder na engleskom).
- **Nešić** koristi sličan WordPress šablon; ističe iskustvo i tim.
- Nijedna ordinacija nema izuzetan, lokalno autentičan sajt — svi su šablonski ili nepostojeći.

**Prilika za Krunicu:**
1. **Bitka za poverenje, ne za „premium":** Krunica nema reputaciju 5,0★ kao Garep — zato se ne sme takmičiti lažnim brojkama. Ističe se **istinom i konkretnošću**: 30 godina, kompletne usluge, lokalna ordinacija u koju se ulazi s ulice.
2. **Autentičnost:** nijedan konkurent nema originalan, lokalno pisan sajt — sajt Krunice može biti **prvi koji zvuči kao lokalna ordinacija iz Ćuprije**, a ne kao prevedeni šablon.
3. **Korektno digitalno prisustvo:** Garep ima lažne recenzije na sajtu, Krunica neće imati nijednu izmišljenu — to je komparativna prednost u poverenju.
4. **Radno vreme i kontakt uvek tačni i vidljivi** — direktan odgovor na najnoviju negativnu recenziju.
5. **Aligneri** kao savremena usluga (mlađa publika) + porodično iskustvo (starija publika) — pokrivanje oba kraja spektra.

**Ne kopiraj konkurente.** Sajt mora biti drugačiji: svoj, originalan, lokalno iskren.

---

## 9. Mapa sajta (Sitemap)

Višestrani statični sajt (nije SPA), sve na srpskom (latinica):

1. **Početna** (`/`) — esencijalna uvodna stranica sa svim ključnim elementima (vidi odeljak 10).
2. **Usluge** (`/usluge/`) — kompletna lista usluga sa kratkim opisima i usmerenjem na poziv/upit.
3. **Usluga — pojedinačno** (opciono, `#usluga-anchor` sekcije na stranici Usluge ili zasebne stranice za glavne usluge) — minimalno: **Aligneri** zaslužuju zaseban sadržaj (dokazan na Instagramu). Ako se radi više stranica, najmanje: Pregled i dijagnostika, Lečenje i popravka zuba, Protetika (krune, mostovi, proteze), Estetska stomatologija, Oralna hirurgija, Parodontologija, Ortodoncija i aligneri, Stomatologija dece.
4. **O nama** (`/o-nama/`) — priča ordinacije: 30 godina, vlasnica Rajka Knežević, posvećenost pacijentu, oprema/standard. Bez izmišljenih detalja o timu (broj lekara NIJE javno poznat — označiti kao nepoznato i predložiti tekst koji klijent potvrđuje).
5. **Kontakt** (`/kontakt/`) — adresa, telefon, email, radno vreme, mapa (Google Maps embed na lokaciji Kneza Miloša 53, Ćuprija), forma za upit, Instagram link, uputstvo za dolazak (parking, orijentir).
6. **Česta pitanja (FAQ)** (`/faq/` ili sekcija na Kontaktu) — pitanja koja pacijenti realno postavljaju (bezbolnost, termini, cene na upit, radno vreme, prijem dece, parking). Odgovore na cene označiti kao „na upit".
7. **Politika privatnosti** (`/privacy/`) — obavezna zbog forme (prikupljanje podataka). Kratka, istinita.

Nema bloga, nema „vesti" — nema dokaza da će se održavati; umesto toga Instagram kao kanal objava.

---

## 10. Arhitektura početne stranice (sekcija po sekcija)

1. **Header (fiksiran/sticky):** logo/monogram „KRUNICA" + naziv „Stomatološka ordinacija Krunica — Ćuprija", navigacija (Početna, Usluge, O nama, Kontakt), istaknuti CTA dugme „Zakaži pregled" (tel link), telefon vidljiv. Na mobilnom: hamburger meni + vidljiv poziv ikona/dugme.
2. **Hero:** naslov sa jasnom vrednosnom ponudom (npr. „Stomatološka ordinacija Krunica — 30 godina brige o vašem osmehu u Ćupriji"), kratak uvod, dva CTA: „Pozovi 035/476-977" (primarni) i „Pogledaj usluge" (sekundarni). Kratki istiniti trust elementi odmah ispod (npr. „Od 1995. godine", „Kompletne usluge", „Kneza Miloša 53"). Fotografija: prava fotografija ordinacije/entuzijaza — klijent treba da obezbedi; do tada elegantna tekstualna kompozicija bez lažnih stock slika (dozvoljen neutralni dekorativni vizuel koji ne tvrdi da je ordinacija).
3. **Zašto mi (3–4 kratke tačke):** 30+ godina iskustva • kompletne usluge na jednom mestu • pažljiv, bezbolan pristup • prijatna porodična atmosfera. Svaka tačka sa jednom rečenicom. Bez brojeva koje ne možemo dokazati.
4. **Usluge (pregled):** 6–8 kategorija u mreži (ne generički bento bez razloga — jednostavna, čista mreža): Pregled i dijagnostika, Lečenje i popravka zuba, Protetika — krune, mostovi i proteze, Estetska stomatologija, Oralna hirurgija, Parodontologija, Ortodoncija i aligneri, Stomatologija za decu. Svaka kategorija: naziv + 1–2 rečenice + link ka sekciji na stranici Usluge. CTA: „Pozovite za termin".
5. **Aligneri (istaknuta usluga):** kratka sekcija o aligner terapiji (dokazano da je nude) — šta je to, za koga, link ka detaljnijem sadržaju. Ako klijent da pre/posle fotografije, prikazati; bez njih — čista tekstualna prezentacija.
6. **O nama (kratko):** 2–3 rečenice o istoriji i pristupu + CTA „Pročitaj više" ka stranici O nama.
7. **Radno vreme + lokacija (blok):** radno vreme (tačno, klijent potvrđuje — do tada placeholder jasno označen), adresa, dugme „Uputstva — Google Maps", telefon. Ovaj blok je kritičan zbog netačnog radnog vremena na Google-u.
8. **Instagram (podrška):** link na profil sa opisom da je ordinacija aktivna na Instagramu (bez live feeda — smanjuje zavisnost od JS/spoljnog API-ja).
9. **FAQ (kratko, 4–6 pitanja):** najčešća pitanja + link na celu listu.
10. **Finalni CTA:** „Prvi korak je poziv" — veliki poziv + telefon + radno vreme.
11. **Footer:** naziv, adresa, telefoni, email, radno vreme, linkovi (Usluge, O nama, Kontakt, FAQ, Politika privatnosti), Instagram, mapa sajta, godina, PIB/MB (istinito).

---

## 11. Važne unutrašnje stranice

### `/usluge/`
- Uloga: centralni katalog usluga — odgovara na „Šta sve radite?".
- Sadržaj: svaka usluga u sekciji sa `id` (za anchor linkove) — naziv, opis od 2–4 rečenice, „za koga je", kratak opis procesa (bez medicinskih tvrdnji), CTA „Zakaži pregled — pozovi".
- Aligneri: podsekcija sa detaljnijim sadržajem (proces, dužina, prednosti — opšti edukativni nivo, bez izmišljenih garancija).
- SEO: naslovi H2/H3 po usluzi, interni anchor linkovi sa početne.
- CTA: telefon uvek dostupan pored sadržaja.

### `/o-nama/`
- Uloga: priča i poverenje.
- Sadržaj: osnovana 1995. godine; 30+ godina kontinuiteta; vlasnica Rajka Knežević; porodična ordinacija; pristup bezbolnoj stomatologiji; savremena oprema (samo ako klijent potvrdi konkretne podatke); adresa na kojoj je generacijama.
- Ograničenje: **ne izmišljati** broj lekara, imena saradnika, sertifikate, diplome, nagrade. Predloženi tekst mora imati TODO za klijenta.
- CTA: poziv.

### `/kontakt/`
- Uloga: konverzija i uputstvo.
- Sadržaj: adresa + Google Maps embed (Kneza Miloša 53, Ćuprija), radno vreme (tačno), telefoni (035/476-977, 063/867-74-71, 061/392-563 — prikazati kao „telefon" varijante; pitati klijenta koji su trenutni), email, Instagram, forma za upit (ime, telefon/email, usluga/poruka, preferirani termin — minimalna forma), napomena o odgovoru u radno vreme.
- Forma: bez `action` endpointa dostupnog — postaviti da šalje na `mailto:` fallback **ili** pripremiti `action` sa jasnim TODO komentarom (npr. Formspree/backend). Forma mora imati stanja: uspeh, greška, validacija, onemogućeno dugme tokom slanja.

### `/faq/`
- Uloga: otklanjanje prepreka pre poziva.
- Pitanja (predlog): Da li je lečenje bezbolno? Kako da zakažem termin? Koje je radno vreme? Da li primate decu? Koliko koštaju usluge / da li postoji cenovnik? (odgovor: cene se saopštavaju nakon pregleda — pošteno i tačno). Gde se nalazite i ima li parkinga? Da li radite vikendom?
- Koristi `<details>/<summary>` ili pristupačni accordion.

### `/privacy/`
- Kratka i jasna politika privatnosti za kontakt formu (svrha prikupljanja, ko ima pristup, kontakt za pitanja). Bez pravnih izmišljotina; tekst označiti da klijent/advokat pregleda.

---

## 12. Dizajn pravac (Design direction)

**Ličnost brenda:** topla, čista, stručna, ljudska. Lokalna ordinacija koju svi znaju, ne korporativni lanac, ne „premium salon".

- **Ton boja:** sveža, smirujuća paleta. Baza: bela/prirodno hladna neutralna (npr. `#F7FAF9`). Primarna akcenat: umereni zeleno-tirkizni/teal ton (medicinsko poverenje + svežina, manje klinički od plave) — npr. `#0E7C7B` / `#0F766E`. Sekundarni akcenat: topli peščani/amber ton za CTA akcente (toplina, ljudskost) — npr. `#D97706`-klasa ali prigušeno. NE koristiti agresivne plavo-ljubičaste gradijente. Tekst: tamno siva `#1F2937`-klasa, sekundarni tekst srednje siva. Kontrast mora zadovoljiti AA.
- **Tipografija:** sistematski par: serifni display za naslove (toplina i karakter — npr. `Fraunces`, `Lora` ili sličan sa ćiriličkom/latiničkom podrškom; **PAŽNJA: Latinica srpska — `čćžšđ` moraju biti podržani** — proveriti glyph set fonta!) + čitljiv sans za telo (`Inter`, `Source Sans 3` ili sličan). Skala: veličine preko `clamp()` za responzivnost. Linija tela 1.6–1.7. Maksimalna širina teksta ~65ch.
- **Layout:** čist, prozračan, kontejner do ~1200px, uredna mreža sa jasnim hijerarhijskim razmacima (konzistentna spacing skala: 4/8/16/24/32/48/64/96). Sekcije razdvojene razmakom, ne okvirima svuda. Umerena upotreba kartica — samo tamo gde grupisanje stvarno pomaže (usluge).
- **Kompozicija:** hero bez gigantskih praznina; sadržaj vidljiv bez skrola na desktopu i mobilnom.
- **Fotografije:** prave fotografije ordinacije (klijent obezbeđuje — TODO). Bez stock fotografija koje tvrde da prikazuju ordinaciju. Do tada: čista tipografska kompozicija, eventualno dekorativne grafike (zub, osmeh — sopstveni minimalni SVG ilustracije u paleti brenda, eksplicitno dekorativne, sa `alt=""`).
- **Ikonografija:** sopstveni konzistentni stroke ikoni (SVG), jedan stil, isti debelina/size.
- **Kartice/ivice:** mali radius (8–12px), suptilne senke (kratke, meke), tanke ivice (`1px` neutralna) — uredno i precizno, ne „dizajnerski alat sa 20px radiusa na sve".
- **Gustina:** srednja — informacije dostupne, ali bez gužve. Tekst kratak i koristan.
- **Responzivno:** mobilna prvo — tipografija preko `clamp()`, mreže se slivaju u 1 kolonu, navigacija u pristupačan meni, sticky donja traka sa pozivom (opciono ali preporučeno na mobilnom: fiksno dugme „Pozovi" koje se ne sakriva tokom skrola).
- **Prepoznatljivost:** sajt NE sme ličiti na WordPress šablon (konkurenti) ni na generički AI sajt. Svaka sekcija mora imati svrhu.

---

## 13. Savremene prakse koje koristiti (2026 — iz istraživanja)

Primenjuju se samo one koje odgovaraju ovom projektu:

1. **Mobile-first** — 62% pretraga stomatologa dolazi sa mobilnih uređaja; mobilno iskustvo je primarno.
2. **Smanjenje trenja do zakazivanja** — minimalna forma (ime, kontakt, usluga, termin); pored forme uvek i opcija poziva; dugme za poziv uvek dostupno na mobilnom.
3. **Autentične fotografije umesto stock** — fotografije stvarnog prostora/ekipe (klijent da obezbedi) grade poverenje više od stock fotografija.
4. **Integracija recenzija** — istinito agregatno stanje Google recenzija + link na profil (klijent potvrđuje prikaz; ako se ne potvrdi, samo link ka Google profilu).
5. **WCAG 2.1/2.2 AA pristupačnost kao standard** — kontrast, tastatura, labele, fokus.
6. **Brza učitavanja (Core Web Vitals)** — statični HTML, optimizovane slike (`srcset`/`loading="lazy"`), bez teških biblioteka, bez ogromnih fontova (`font-display: swap`).
7. **Strukturirani podaci** — `LocalBusiness`/`Dentist` schema (JSON-LD) sa adresom, telefonom, radnim vremenom.
8. **Vidljivo radno vreme i tačni podaci** — direktan odgovor na postojeću negativnu recenziju (netačno radno vreme na Google profilu).
9. **Pristupačni accordion/FAQ** — detalji bez preopterećenja stranice.
10. **Minimalan JavaScript** — sajt mora raditi bez JS-a; JS samo za forme, meni i sitne interakcije (progressive enhancement).

**Ne koristiti** (za ovaj projekat): dark premium teme, bento grid sa gradient blobovima, AI chat, auto-video, paralaks, scroll-jacking, animacije bez svrhe.

---

## 14. UX zahtevi

- **Navigacija:** maksimalno plitka (1 nivo), predvidljiva; „Zakaži pregled" = tel link (`tel:+38135476977`), ne skrivena akcija.
- **Hijerarhija sadržaja:** na svakoj stranici prvo „ko si / šta nudiš / šta da uradim".
- **Mobilno iskustvo:** sticky CTA za poziv; tipografija bez zumiranja; forme bez horizontalnog skrola; touch ciljevi ≥ 44px.
- **Forma:** labele iznad polja (placeholder nije labela), validacija sa jasnim porukama (srpski), stanja: idle → validacija → slanje (dugme onemogućeno + spinner) → uspeh (potvrda) / greška (sačuvani podaci!). Email/podaci se ne smeju izgubiti na grešci.
- **CTA ponašanje:** primarni CTA je tel link svuda; sekundarni — forme/anchor. Jedan primarni CTA po sekciji.
- **Poverenje:** lokacija + radno vreme + telefon vidljivi na svim stranicama (header/footer); na kontaktima mapa.
- **Korisnička putovanja:**
  - Bol/problem → Početna hero → Pozovi → zakazano. (max 1 klik do poziva)
  - Estetika/aligneri → Usluge → Aligneri → Upit forma.
  - Roditelj → FAQ (deca, bezbolnost) → Pozovi.
  - Dolazak → Kontakt → Mapa → uputstvo.
- **Greške:** 404 stranica jednostavna, sa linkovima na Početna/Kontakt. Nema „mrtvih" linkova.
- **Tastatura/pristupačnost:** sve interakcije sa tastature, vidljiv fokus (ne uklanjati outline bez zamene), `skip to content`, logičan tab redosled, `aria` za meni/accordion, `prefers-reduced-motion`.

---

## 15. Responzivni zahtevi

- **Mobilno (≤480px):** 1 kolona, meni u hamburger (pristupačan, `aria-expanded`, fokus menadžment), sticky poziv dugme, mape/embed preko celog ekrana, tipografija ≥16px telo.
- **Tablet (481–900px):** 2 kolone za usluge, kompaktniji header.
- **Desktop (>900px):** pune mreže (3–4 kolone usluge), hero sa dve kolone (tekst + vizuel).
- **Sve:** bez horizontalnog overflow-a; `min-width:0` na flex/grid decom; slike sa `max-width:100%`; dugački tekstovi (npr. adresa) se lome ispravno; sticky elementi ne prekrivaju sadržaj pri anchor navigaciji (`scroll-margin-top`).
- Ispitati: 360, 390, 768, 1024, 1440 px.

---

## 16. Pristupačnost

- Semantički HTML: `header`, `nav`, `main`, `section` (sa `aria-labelledby` gde je korisno), `h1`–`h3` hijerarhija, `footer`, `address` za kontakt.
- Svaka forma: vidljive `<label>`; poruke grešaka povezane (`aria-describedby`, `aria-live`).
- Slike: smislene `alt`; dekorativne `alt=""` + `aria-hidden`.
- Kontrast: AA (4.5:1 tekst, 3:1 veliki tekst/UI) — proveriti sve kombinacije.
- Fokus: vidljiv `:focus-visible` ring u boji brenda.
- Tastatura: meni, accordion, forme — kompletan rad preko tastature; `Escape` zatvara meni; fokus se vraća na dugme nakon zatvaranja menija.
- `lang="sr-Latn"` (ili `sr` — odluka: latinica; postaviti `lang="sr-Latn"`).
- `prefers-reduced-motion`: smanjiti/ukloniti animacije.
- Touch ciljevi ≥44px.

---

## 17. SEO

- **Metadata na svakoj stranici:** `title` (do ~60 znakova, npr. „Stomatološka ordinacija Krunica Ćuprija — 30 godina iskustva"), `description` (do ~155), canonical.
- **Ključne fraze (prirodno, bez nabijanja):** stomatolog Ćuprija, zubar Ćuprija, stomatološka ordinacija Ćuprija, zubna ordinacija Krunica, popravka zuba Ćuprija, aligneri Ćuprija, zubne krunice.
- **Open Graph / Twitter card:** naslov, opis, slika (logo/izabrana slika).
- **JSON-LD `Dentist`/`LocalBusiness`:** naziv, adresa, telefon (svi), email, radno vreme (kada potvrđeno — do tada bez netačnih podataka!), geolokacija (43.9263, 21.3728821), `priceRange` (bez vrednosti ako nema), link na Instagram, `foundingDate: 1995-10-30`.
- **Struktura naslova:** jedna `h1` po stranici, smislena hijerarhija.
- **Sitemap.xml + robots.txt** u korenu.
- **URL struktura:** kratka, čista, latinica (`/usluge/`, `/o-nama/`, `/kontakt/`, `/faq/`).
- **Lokalni SEO:** adresa + mapa + „Ćuprija" kontekst kroz sadržaj; link na Google Maps profil.
- **Brojke:** NEMOJ dodavati lažne statistike ili godine u naslovima ako nisu tačne.

---

## 18. Performanse

- Statični HTML/CSS/JS, bez build step-a (ili minimalan). Bez framework-a, bez biblioteka za UI.
- Slike: WebP/AVIF, `srcset` + `sizes`, `width/height` (bez layout shift), `loading="lazy"` ispod fold-a, `fetchpriority="high"` za hero sliku.
- Fontovi: max 2 familije × max 3 težine, `font-display: swap`, `preload` kritičnih.
- CSS: jedan fajl, custom properties, bez `@import` lanca; minifikovano.
- JS: jedan mali fajl, `defer`, bez eksternih skripti (nema Google Fonts preko treće strane ako može self-host; nema widgeta trećih strana).
- Bez velikih animacija, bez video autoplay.
- Embed mape: učitati `loading="lazy"` (iframe) ili link + statička slika mape.

---

## 19. Pokret i interakcija

- Suptilne tranzicije: hover/focus stanja dugmadi i linkova (150–200ms), meko otvaranje menija, blagi fade za sekcije **samo** ako ne ometa (i poštuje `prefers-reduced-motion`).
- `scroll-behavior: smooth` (sa `prefers-reduced-motion` isključenjem).
- Bez parallaxa, bez auto-carousel-a, bez animacije koja nema svrhu.
- Mikrointerakcije samo tamo gde daju povratnu informaciju (npr. stanje dugmeta forme tokom slanja).

---

## 20. Komponente (stvarne potrebe)

- Header (sticky) + navigacija + tel CTA.
- Mobile menu (hamburger, pristupačan).
- Hero (naslov, podnaslov, 2 CTA, trust elementi).
- Trust strip (3–4 kratke činjenice).
- Uslužne kartice / mreža.
- Uslužna sekcija (anchor) sa sadržajem + CTA.
- Sekcija „Radno vreme i lokacija".
- Kontakt forma (ime, telefon/email, usluga, poruka, preferirani termin) sa svim stanjima.
- Google Maps embed (ili link + slika).
- FAQ accordion (`<details>`).
- Finalni CTA blok.
- Footer (kontakti, linkovi, PIB/MB, Instagram, politika privatnosti).
- Sticky mobile „Pozovi" bar.
- 404 stranica.
- JSON-LD blok.
- Favicon/logo (jednostavan, sam napravljen SVG monogram „K" u boji brenda — bez izmišljanja zvaničnog logotipa).

---

## 21. Pravila sadržaja

- **Sve istinito.** Zabranjeno izmišljati: recenzije, broj pacijenata, nagrade, sertifikate, diplome, imena saradnika, cene, garancije, radno vreme, fotografije ordinacije.
- Jezik: srpski (latinica), korektan, prirodan, bez reklamnog naduvavanja. Dugačke rečenice — kratko i jasno.
- CTA tekstovi konkretni: „Pozovi za termin", „Zakaži pregled", „Pogledaj usluge", „Kako do nas".
- Stavke koje klijent mora potvrditi označi u kodu i dokumentaciji kao `TODO: potvrda klijenta` (radno vreme, tačan spisak usluga, koje fotografije, koji telefoni su trenutni, cene).
- Placeholderi sadržaja moraju biti vidljivo označeni kao takvi (HTML komentar + `<!-- TODO -->`), ali stranica mora izgledati kompletno čak i sa placeholderom (bez „Lorem ipsum" u proizvodnom izgledu — koristiti najbolje poznatu istinitu informaciju ili označen privremeni tekst).

---

## 22. Ograničenja postojećeg projekta

- Repozitorijum `/home/ivanst/projects/krunica` je **prazan**.
- Preporučeni stack: **statični višestrani sajt — čist HTML5 + CSS (custom properties) + minimalni vanilla JS (bez zavisnosti)**. Razlozi: maksimalna brzina, jeftino hostovanje (bilo koji statični hosting), dugoročna održivost bez build pipeline-a, SEO i CWV.
- Ne dodavati framework (React/Vue/Astro/Next) bez opravdanja — za ovaj projekat nije potreban. Ako implementacioni agent smatra da je SSG potreban, neka koristi najjednostavniji (npr. 11ty) i dokumentuje zašto — ali statični HTML je podrazumevano rešenje.
- Organizacija fajlova: `index.html`, `usluge.html`, `o-nama.html`, `kontakt.html`, `faq.html`, `privacy.html`, `404.html`, `css/`, `js/`, `img/`, `sitemap.xml`, `robots.txt`, `favicon.svg`.

---

## 23. Instrukcije za implementaciju

1. Prvo pregledaj repozitorijum (trenutno prazan) i pročitaj ceo ovaj brief.
2. Napravi kratak interni plan implementacije pre koda.
3. Implementiraj kompletne stranice: Početna, Usluge, O nama, Kontakt, FAQ, Politika privatnosti, 404.
4. Koristi preporučeni stack (statični HTML/CSS/JS) i reuse-uj komponente (header/footer/CTA u jednom CSS-u, bez duplikacije).
5. Izbegavaj nepotrebne zavisnosti (nula paketa je cilj).
6. Kompletan responzivni dizajn (mobilno primarno).
7. Semantički HTML, pristupačnost, metadata, JSON-LD, sitemap, robots.
8. Realna stanja i interakcije (meni, forma, accordion, fokus, reduced-motion).
9. Pokreni dostupne provere (lint/validacija ako postoji; najmanje: validacija HTML-a preko `npx html-validate` ako je dostupno, bez instalacije novih zavisnosti ako nije).
10. Pregledaj rezultat u browseru preko Playwright-a ako je dostupan: desktop i mobilni (360px, 768px, 1440px), proveri meni, forme, stanja, overflow, konzolu.
11. Ispravi uočene vizuelne/interakcione probleme.
12. Ne završavaj na „mockup kodu" — cilj je funkcionalan, gotov sajt.

---

## 24. Dizajn anti-patterni (zabranjeno)

- Plavo-ljubičasti gradienti i „SaaS" izgled.
- Bento grid sa morphing gradient blobovima.
- Staklasti (glassmorphism) efekti bez potrebe.
- Gigantski prazni hero koji ne staje u ekran na mobilnom.
- Sve u karticama / kartice bez svrhe.
- Lažne statistike, lažne recenzije, lažne nagrade, lažni „Trusted by" logo-i.
- Emoji kao ikonografski sistem (osim ako klijent to ne traži).
- Automatski carousel-i, autoplay video, parallax, scroll-jacking.
- Uklanjanje fokus outline-a bez zamene.
- Globalno `overflow-x: hidden` da se sakrije problem.
- Deskriptivni tekstovi tipa „ova sekcija gradi poverenje" — sadržaj mora biti stvarni sadržaj.
- Klikanje na generičke šablone (ne sme ličiti na garep.rs/ordinacijanesic.rs).
- „Cenovnik" stranica sa praznim stavkama ili izmišljenim cenama.
- Bilo koji sadržaj na engleskom na glavnim stranicama (sem kod/attributa).

---

## 25. Kriterijumi prihvatanja (Definition of Done)

- [ ] Sve stranice implementirane: Početna, Usluge, O nama, Kontakt, FAQ, Politika privatnosti, 404.
- [ ] Sajt kompletan responzivan (360, 390, 768, 1024, 1440 px) bez horizontalnog overflow-a.
- [ ] Navigacija radi; mobilni meni pristupačan (tastatura, `aria-expanded`, fokus povratak, `Escape`).
- [ ] CTA tok radi: tel linkovi svuda ispravni; forma ima validaciju, slanje, uspeh/greška stanja sa čuvanjem podataka; bez konzolnih grešaka izazvanih implementacijom.
- [ ] Radno vreme/lokacija/telefoni vidljivi na svim stranicama (header/footer), tačni (TODO za klijenta gde nije potvrđeno).
- [ ] Semantička struktura: jedna `h1` po stranici, logična hijerarhija, `main`/`nav`/`address`.
- [ ] Pristupačnost: kontrast AA, vidljiv fokus, labele u formama, smislen `alt`, `lang="sr-Latn"`, `prefers-reduced-motion`.
- [ ] Metadata, canonical, Open Graph na svim stranicama; `sitemap.xml` + `robots.txt`.
- [ ] JSON-LD `Dentist` schema sa tačnim podacima (bez radnog vremena dok nije potvrđeno).
- [ ] Slike optimizovane (WebP/AVIF, `srcset`, dimenzije); fontovi `swap`, bez layout shift-a.
- [ ] Nula izmišljenih poslovnih informacija; sve nepotvrđeno označeno `TODO: potvrda klijenta`.
- [ ] Sajt radi bez JavaScript-a (sadržaj dostupan; JS samo poboljšava).
- [ ] Nema nepotrebnih zavisnosti; build (ako postoji) prolazi.
- [ ] Vizuelni rezultat odgovara dizajn pravcu iz ovog briefa (topao, čist, autentičan; ne šablonski).
- [ ] Pregled u browseru (Playwright) obavljen na desktopu i mobilnom; uočeni problemi ispravljeni.

---

## 26. Verifikovani izvori

**Zvanični/registar:**
- companywall.rs — firma/zubna-ordinacija-krunica-rajka-knezevic-pr-cuprija/MMn4weVD (registarski podaci, status, računi)
- krunica.ls.rs (automatska stranica registra — NIJE pravi sajt, ne koristiti kao osnovu)
- kompanije.net /Srbija/…/258705 (PIB, MB, telefoni)

**Kompanijski profili:**
- instagram.com/ordinacijakrunica (bio, highlight „Aligneri", aktivnost, telefon 061/392-563)
- google.com/maps → „Krunica", Kneza Miloša, Ćuprija (recenzije: 3,3★, 12 recenzija; nepreuzet profil; netačno radno vreme)

**Imenici:**
- planplus.rs/stomatoloska-ordinacija-krunica/56452
- ordinacije.info/stomatoloska-ordinacija-krunica
- hipokratija.rs/ustanove/stomatoloska-ordinacija-krunica
- mojakompanija.com/samostalna-zubna-ordinacija-krunica

**Konkurenti:**
- garep.rs (sajt, pozicioniranje, lažne demo recenzije, cenovnik placeholder)
- instagram.com/zubna_ordinacija_garep (3,7K pratilaca, 5,0★/52 recenzije)
- ordinacijanesic.rs (27 godina, usluge, tim)
- instagram.com/primadental035 (Prima Dental — usluge)

**Istraživanje trendova (2026):**
- dentalbase.ai — Modern Dental Website Design in 2026 (62% mobilnih pretraga, 26% online zakazivanja, realne fotografije > stock, 98% pacijenata čita recenzije, WCAG 2.1 AA)
- karadinfotech.com — Dental Practice Website Design: Conversion Guide 2026 (minimalne forme, sticky poziv, „book i call" uporedo, transparentne cene, trust signali)
- orbix.studio — Healthcare Web Design Trends 2026 (mobile-first, WCAG, <3s učitavanje, online booking)
- designdeluxe.in — Dental Website Design Trends 2026 (mobilna prvo, pristupačnost, autentičnost)
- curtisdesign.com — Best Dental Website Designs for 2026 (mobile-first, jasna CTA, recenzije)

---

## 27. Nepoznanice / TODO (klijent mora potvrditi)

1. **Radno vreme** — nije javno dostupno; Google profil pogrešno kaže „24h". OBAVEZNO od klijenta pre objave (jedna negativna recenzija je upravo zbog toga).
2. **Tačan spisak usluga** — na osnovu bio-a „kompletne usluge" i highlight-a „Aligneri" predložena lista; klijent potvrđuje.
3. **Trenutni telefoni** — tri broja u opticaju (035/476-977, 063/867-74-71, 061/392-563); klijent potvrđuje koji su aktivni i koji je primarni.
4. **Fotografije** — nema javno dostupnih fotografija ordinacije; klijent treba da obezbedi (enterijer, ulaz, tim). Do tada dekorativni vizueli bez lažnih tvrdnji.
5. **Cene** — nisu javne; ne objavljivati izmišljene. Moguća poruka „cene na upit/nakon pregleda" uz saglasnost klijenta.
6. **Tim/ekipa** — broj lekara i imena NISU javni; tekst o timu predložiti klijentu na potvrdu.
7. **Oprema/sertifikati** — bez izmišljanja; ako klijent da podatke, dodati.
8. **Google Business Profile** — preporuka klijentu (van sajta): preuzeti profil, ispraviti radno vreme, dodati sajt, odgovarati na recenzije. Ovo nije deo veb-sajta ali je kritično za lokalni SEO i reputaciju.
9. **Prikaz recenzija na sajtu** — agregatno stanje sa Google-a prikazati samo uz potvrdu klijenta; inače samo link ka profilu.
10. **Email za formu** — forma trenutno nema backend; odlučiti zajedno sa klijentom (mailto fallback / Formspree / jednostavni endpoint). U kodu jasno TODO.
11. **Domen** — novi domen (npr. krunica.rs ili sl.) nije definisan; sajt je agnostik u odnosu na domen (relativni linkovi).
12. **Logo** — ne postoji javno dostupan zvanični logo; koristiti jednostavan SVG monogram koji klijent može kasnije zameniti.
