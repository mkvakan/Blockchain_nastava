# AI dnevnik

## T1 — Postavljanje projekta 19.10.2026.
- Cilj termina: Vidjeti kako agent funkcionira i što će napraviti
- Najkorisniji prompt (kopiran u cijelosti):
/plan Napravi mi app sa Fontend, pomoću vue 3 za neku studentsku udrugu. Stavi naziv udruge, i gumb spoji novčanik. Također napravi stranicu o nama.
- Što je AI napravio dobro:
postavio je to-do listu tako da sam vidio što će napraviti i mogao sam promjeniti plan
- Što je AI napravio drugačije nego što sam očekivao: mislio sam da će ga staviti gum spoji novčanik negdje u sredinu, ali to je bila greška sa moje strane kad nisam naveo točno kamo da ga stavi.
- Što sam dodao u AGENTS.md:
- Provjera: Projevu sam napravio tako da sam pregledao što je sve dodao.
- Commit: 8122886cfc2aeba923fb8271c62b2b519d557688

## T2 - Kreiranje MetaMask wallet-a i dorada frontenda 26.10.2026.
- Cilj termina: Napraviti MetaMask wallet i doraditi frontend tako da se spojimo s wallet-om.
- Najkorisniji prompt: "napravi mi da se na svome frontend-u mogu spojiti sa svojim metamask wallet-om, i da mogu slati"
- Što je AI napravio dobro: kada je transakcija prošla, stavio je link za etherscan tako da se može vidjeti transakcija koju smo napravili
- Što je AI napravio drugačije nego što sam očekivao: -------------
- Što sam dodao u AGENT.md: 
- Provjera: Projevu sam napravio tako da sam pregledao što je sve dodao.
- Commit: c4b6f79c085015726ee3ec337b5b7500e823eca7

## T3 -  Specifikacija prije koda 2.11.2026.

Odluke o nalazima recenzije specifikacije. U specifikaciju ulaze samo proturječja i kriteriji koji nedostaju uz već zapisana pravila.

| Nalaz | Odluka (prihvaćeno / odbijeno) | Obrazloženje |
| --- | --- | --- |
| 1. Uklanjanje vlasnika: K19 traži `Samo vlasnik smije ukloniti administratora.`, K21 za administratora koji uklanja vlasnika traži `Administrator ne moze ukloniti vlasnika.`, a K20 za adresu koja nije administrator traži `Adresa nije administrator.` Funkcija „Ukloni administratora“ dopušta poziv samo vlasniku. Matrica ima zasebnu radnju „Ukloniti vlasnika“ koje nema u katalogu funkcija. | prihvaćeno | Isti poziv ne može završiti trima porukama. U specifikaciji ostaje jedna funkcija, uklanjanje administratora. Provjera pozivatelja ide prva: tko nije vlasnik dobiva `Samo vlasnik smije ukloniti administratora.` Ako vlasnik uklanja adresu koja nije administrator, poruka je `Adresa nije administrator.` Ako vlasnik ukloni samoga sebe iz skupa administratora, gubi samo tu ulogu i i dalje smije izdavati. Vlasništvo se tim pozivom ne mijenja. |
| 3. „Prenesi LabCoin“ i odluke o tokenu prijenos daju korisniku, a korisnik je definiran kao svaka adresa osim vlasnika i administratora. Matrica prijenos vlastitog LabCoina dopušta sve tri uloge. K2 administratoru ostavlja 1 LBC na vlastitoj adresi bez pravila za daljnji prijenos. | prihvaćeno | Matrica je konkretnija od definicije uloge. Vlasnik i administrator smiju prenijeti vlastiti saldo pod istim uvjetima kao korisnik: dovoljan saldo, iznos veći od nule, primatelj nije nulta adresa. Ukupna količina se ne mijenja. |
| 5. Rok je „30 puta 24 sata“, cilj se gleda „na isteku“, a povlačenje i isplata rade „nakon roka“. K25 kaže samo „30 dana“. K32 odbija uplatu tek kad je prošlo „više od 30 dana“, pa u sekundi isteka uplata, povrat i isplata nemaju ishod. | prihvaćeno | Rok je `trenutakOtvaranja + 2_592_000` sekundi. U sekundi prije toga uplata od 0,01 ETH prolazi, a povlačenje i isplata padaju zbog prijevremenog poziva. U sekundi roka i poslije nje uplata pada s `Rok je istekao.`, a povlačenje i isplata ovise samo o zbroju. |
| 7. K6 pokriva 9.900 + 100 = 10.000 LBC, K7 pokriva izdavanje kad je količina već 10.000 LBC. Izdavanje koje granicu prijeđe iz sredine, na primjer 9.950 + 100, nema kriterij. | prihvaćeno | Pravilo „ukupna količina ne smije prijeći 10.000 LBC“ već postoji. Dodaje se kriterij: pri ukupnoj količini 9.950 LBC izdavanje 100 LBC pada s `Ukupna kolicina ne smije prijeci 10000 LBC.` i količina ostaje 9.950 LBC, a izdavanje 50 LBC prolazi i količina postaje 10.000 LBC. |
| 12. K35 i K39 imaju jednog uplatitelja. Pravilo „tuđe uplate ne može povući“ nema kriterij, pa povrat cijelog salda jedinom uplatitelju i dalje prolazi K35. | prihvaćeno | Dodaje se kriterij s dva uplatitelja. Nakon roka i zbroja 0,4 ETH prvi povlači svojih 0,2 ETH, zapis drugog ostaje 0,2 ETH, a isplata vlasniku i dalje pada s `Cilj nije dosegnut.` Pri zbroju 0,6 ETH vlasnik prima oba iznosa, a uplatitelj svoje ne može povući. |
| 19. „Povuci svoju uplatu“ prvo šalje ETH pa briše dug. Ugovor-uplatitelj može u istom pozivu ući ponovno i povući iznos iz tuđeg dijela salda. Predloženi kriterij traži da drugi poziv u istom lancu padne s `Uplata je vec povucena.` i da tuđi zapis ostane netaknut. | odbijeno | Ovo je ispod razine T3, specifikacije prije koda. Specifikacija već fiksira ishod: uplatitelj povlači zbroj svojih uplata i tuđu ne može povući. Redoslijed slanja i brisanja duga te zaštita od ponovnog ulaska pripadaju implementaciji ugovora, ne novom poslovnom pravilu. |

Cilj termina: napisati specifikaciju svog tokena i modula koja je dovoljno precizna da AI iz nje može napisati
pametni ugovor bez nagađanja. Specifikaciju ćeš provjeriti uz AI kritičara, a iz nje izvesti sučelje
ugovora koje se kompajlira. Zatim ćeš uz AI napisati svoj prvi pametni ugovor, token, objaviti ga u
Remix VM-u i klikanjem provjeriti tri kriterija iz specifikacije. Modul dolazi na idućoj vježbi, ali su sve
odluke o njemu već donesene. Pregled specifikacije u paru je domaća zadaća do iduće vježbe.

Najkorisniji prompt (kopiran u cijelosti): objasni pitanje (pitanj koje postavljao za ugovor)
Što je AI napravio dobro: sve je napravio kako je zamišljeno
Što je AI napravio drugačije nego što sam očekivao: ----------
Što sam dodao u AGENTS.md: ---------
Provjera: pregled koda
Commit:

## Vježba 4: testovi
- Prompt: (U docs/SPEC.md su kriteriji prihvaćanja za token (K1, K2, ...), a u
contracts/LabCoin.sol je ugovor.
Napiši Hardhat 3 testove u test/LabCoin.test.js: JavaScript (ne TypeScript),
ESM,
mocha + chai, ethers v6, na početku:
import { network } from "hardhat"; const { ethers } = await
network.connect();
Pravila:
- jedan it() po kriteriju tokena, naziv počinje oznakom kriterija (npr. "K3:
...");
- za neuspješne kriterije koristi revertedWith s točnom porukom iz ugovora;
- za događaje koristi emit(...).withArgs(...);
- svaki test sam priprema stanje u beforeEach, bez ovisnosti o drugim
testovima;
- ne mijenjaj ugovor; ako kriterij nije moguće testirati, napiši to kao
komentar.)

- Testova: 24, prolazi: 24
- Greška AI-ja koju sam uočio: --------
- Mutacijska provjera: maknuo sam require "// require(msg.sender == owner() || administratori[msg.sender], "Samo vlasnik ili administrator smije izdati.");
", pao je test "K18 i K3"

## Vježba 4: objava na lokalnoj mreži
- Adresa ugovora / hash transakcije / blok / gas: adresa 0x5FbDB2315678afecb367f032d93F642f64180aa3, transakcija objave 0xc1769adba29e458d51d36a1e9add03ed458d8a457da9f50bc7e6d9c4039d2078, blok 1, gas 2164881.

- Zašto objava troši gas, a čitanje salda ne?:  Objava je transakcija koja na lanac zapisuje novi ugovor, a čitanje salda samo pita čvor za postojeće stanje i ništa ne mijenja, pa se ne plaća gas.

- Zašto je druga transakcija (postaviAdministratora) potrošila puno manje
gasa od objave?: dodajAdministratora je samo upisala jednu adresu u postojeći ugovor i potrošila 46704 gasa, dok objava na lanac stavlja cijeli bytecode ugovora.

- Što bi se dogodilo s ugovorom da sad ugasim npx hardhat node?: Lokalni lanac živi samo u memoriji tog procesa, pa bi se ugovor izgubio i nakon novog pokretanja čvora trebalo bi ga ponovno objaviti.


## T5 - Pregled koda i sigurnos

U pregledu sam označio da promjena administratora ne šalje događaj, što AI nije naveo, a AI je naveo zastoj administratorske zastavice vlasnika i nedostatak koda za skupljanje ETH-a, što ja nisam izdvojio kao nalaz.

# rezultat testa prije popravka
npm warn Unknown env config "devdir". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.
No contracts to compile

Running Solidity tests


Running Mocha tests


  LabCoin
    √ K1: vlasnik izdaje 100 LBC korisniku
    √ K3: obican korisnik ne smije izdati
    √ K4: izdavanje nule je odbijeno
    √ K5: izdavanje iznad 100 LBC je odbijeno
    √ K8: izdavanje na nultu adresu je odbijeno
    √ K14: dodani administrator smije izdati
    √ K15: korisnik ne smije dodati administratora
    √ K16: administrator ne moze biti nulta adresa
    √ K19: korisnik ne smije ukloniti administratora
    √ K20: uklanjanje adrese koja nije administrator je odbijeno
    √ K22: vlasnik prenosi vlasnistvo
    √ K23: korisnik ne smije prenijeti vlasnistvo
    √ K24: vlasnistvo se ne moze prenijeti na nultu adresu
    K2
      √ K2: administrator izdaje 1 LBC sebi
    K6
      √ K6: izdavanje do granice od 10000 LBC prolazi
    K7
      √ K7: izdavanje preko 10000 LBC je odbijeno
    K9
      √ K9: korisnik salje 4 LBC drugom korisniku
    K10
      √ K10: prijenos veci od salda je odbijen
    K11
      √ K11: prijenos na nultu adresu je odbijen
    K12
      √ K12: transferFrom ne mice tokene
    K13
      √ K13: spaljivanje nije dopusteno
    K17
      √ K17: ista adresa ne moze biti administrator dvaput
    K18
      √ K18: uklonjeni administrator vise ne smije izdati
    K21
      √ K21: administrator ne moze ukloniti vlasnika

  Sigurnost
    1) S1: napadac se ne moze sam postaviti za administratora
    2) S2: napadac ne moze sebi dodijeliti bodove


  24 passing (1s)
  2 failing

  1) Sigurnost
       S1: napadac se ne moze sam postaviti za administratora:
     TypeError: token.connect(...).postaviAdministratora is not a function
      at Context.<anonymous> (file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/test/Sigurnost.test.js:13:31)
      at callFn (file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runnable.js:360:23)
      at Test.run (file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runnable.js:348:7)
      at Runner.runTest (file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runner.js:809:10)
      at file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runner.js:949:12
      at next (file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runner.js:724:14)
      at file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runner.js:734:7
      at next (file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runner.js:595:14)
      at cbHookRun (file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runner.js:682:7)
      at done (file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runnable.js:304:7)

  2) Sigurnost
       S2: napadac ne moze sebi dodijeliti bodove:
     TypeError: token.connect(...).dodijeliBodove is not a function
      at Context.<anonymous> (file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/test/Sigurnost.test.js:19:37)
      at callFn (file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runnable.js:360:23)
      at Test.run (file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runnable.js:348:7)
      at Runner.runTest (file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runner.js:809:10)
      at file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runner.js:949:12
      at next (file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runner.js:724:14)
      at file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runner.js:734:7
      at next (file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runner.js:595:14)
      at cbHookRun (file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runner.js:682:7)
      at done (file:///C:/Users/Mrky/Documents/FaksFiles/Blockchain_nastava/node_modules/mocha/lib/runnable.js:304:7)




24 passing (24 mocha)
2 failing (2 mocha)

Test run failed
WARNING: hre.network.connect() is deprecated and will be removed in a future version. Use hre.network.create() or hre.network.getOrCreate() instead.


# rezultat tajne.js
Slot 3 je naziv LabCoin: bajtovi 4c6162436f696e su ASCII za „LabCoin“, a zadnji bajt 0e (14) je dvostruka duljina tog teksta. Slot 4 je oznaka LBC (4c4243, duljina 06). Slot 5 je adresa vlasnika 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266


## T6 - Objava na Sepoliji

Transakcija objave: https://sepolia.etherscan.io/tx/0x9630d4611192b707542e591eecf9c406e77db1dc1766a6f8cccb789f3310169a

| Polje na Etherscanu | Moja vrijednost |
| --- | --- |
| Status | Uspjela (Success) |
| Block | 12242534. Broj potvrda raste sa svakim novim blokom. |
| From | 0xdcF5076728a1d8515C0b27A87FEba088D346f61C |
| To | Contract Creation, novi ugovor 0x707877FbE5642D8552B0259bcfDDEF8bd2A11E04. Objava nema primatelja. |
| Value | 0 ETH |
| Gas Used | 16636055 |
| Gas Price | 10 wei, odnosno 0.00000001 Gwei |
| Transaction Fee | 0.00000000016636055 ETH (16636055 × 10 wei) |

- Usporedba Gas Used s Vježbom 4: lokalna objava tada je potrošila 2164881 plina. Isti današnji bytecode na lokalnom Hardhat čvoru troši 2378119. Razlika prema Vježbi 4 je mala jer je ugovor u međuvremenu dobio još par funkcija. Na Sepoliji ista objava troši 16636055. Brojevi nisu gotovo isti. Sepolia od 6. 10. 2026. ima hardfork Glamsterdam i EIP-8037: spremanje novog bytecodea više ne košta 200 plina po bajtu, nego 1530, uz dodatni trošak za novi račun. Lokalni čvor još računa po starom rasporedu. Cijena plina i dalje je posebna stvar: ovdje je bila 10 wei, pa je naknada sitna iako je Gas Used velik.

- Transakcija dodjele 0xc8adbcf8b1596df43634fe22fd920ab067cf56eded9c780df8f7f605473a8747 na kartici Logs ima jedan događaj: Transfer od nulte adrese 0x0000000000000000000000000000000000000000 prema 0xdcF5076728a1d8515C0b27A87FEba088D346f61C, iznos 10000000 najmanjih jedinica, što je 10 LBC. To je ERC-20 zapis da su tokeni stvoreni. Drugog događaja s razlogom dodjele nema. LabCoin u izdajLabCoin ne šalje vlastiti događaj, a tekst "Prva dodjela" u tu funkciju uopće ne ulazi.

- Greška ili prijedlog AI-ja koji sam odbio: ---

## Vježba 7: sučelje, novčanik i čitanje

Dio 1 nije rađen ispočetka. Vue projekt već postoji u `frontend/` (Pinia da, router i ostalo ne). `ethers` 6.17.0 je dodan. `node_modules` je u `.gitignore` i Git ga ne prati.

Dio 2, skripta `scripts/izvezi-za-sucelje.js`. Nema `deployContract`. Na ovom računalu `npx hardhat run` ne stigne do skripte: Windows blokira `node_modules/@nomicfoundation/edr-win32-x64-msvc/edr.win32-x64-msvc.node` (Application Control), pa Hardhat javi da ne nalazi native binding. Iste provjere koje skripta radi (getCode, potvrda objave, chainId) odrađene su preko javnog Sepolia RPC-a:

- Točni podaci: chainId 11155111, blok objave 12242534, adresa iz potvrde `0x707877FbE5642D8552B0259bcfDDEF8bd2A11E04`. To je isti blok kao na Etherscanu u zapisu T6.
- Pogrešna adresa (zadnja znamenka 4 promijenjena u 5): `getCode` vraća `0x`.
- Bez lokalnog Hardhat čvora taj treći slučaj ovdje nije pokrenut, jer se ni ugrađena mreža ne može podići dok je native modul blokiran.

ABI iz kompajliranja LabCoina ima `balanceOf`, `jeAdministrator` i događaj `Transfer`. Događaja `BodoviDodijeljeni` nema. U ABI-ju nema privatnog ključa. JSON je u `frontend/src/ugovori/LabCoin.json`.

Provjera koda sučelja:

| Stavka | Zapis |
| --- | --- |
| `BrowserProvider` i `Contract` iz `ethers`, ne `Web3Provider` | vrijedi |
| Provider je obična varijabla u `blockchain.js`, nije u ref ni u storeu | vrijedi |
| Ugovor za čitanje dobiva provider, ne signer | vrijedi |
| `osvjezi()` prvo usporedi chainId s 11155111, pa tek onda čita | vrijedi |
| Adresa, chainId, blok objave i ABI dolaze iz JSON-a | vrijedi |
| Store drži samo obične podatke (string, bigint, boolean, niz objekata) | vrijedi |
| `App.vue` nema ethers i samo prikazuje store | vrijedi |

`blockchain.js`:

- `ocekivaniChainId` vraća chainId iz JSON-a.
- `blokObjave` vraća broj bloka od kojeg se čitaju događaji.
- `dohvatiProvider` pri prvom pozivu napravi `BrowserProvider` nad `window.ethereum` i drži ga u varijabli modula.
- `zaboraviProvider` odbaci taj provider nakon promjene mreže.
- `ugovorZaCitanje` vrati ugovor spojen na provider, bez potpisa.

- Što je AI napisao krivo ili zastarjelo (npr. ethers v5, provider u storeu) i kako sam to našao: prva skica je stavila čitanje u `stores/token.js` i JSON s engleskim poljima `address` i `deploymentBlock`. To nije raspored iz vježbe. Popravljeno je na `blockchain.js`, `stores/novcanik.js` i `frontend/src/ugovori/LabCoin.json` s poljima `adresa`, `chainId`, `blokObjave` i `abi`. Ethers v5 nije korišten. `deployContract` u skripti za izvoz nije prihvaćen.
- Pogrešna mreža: što sučelje pokaže: poruku `Pogrešna mreža. Očekuje se chainId 11155111.` Saldo se tada ne postavlja na nulu. Klik u MetaMasku ovdje nije odrađen jer u pregledniku alata nema MetaMaska; stranica bez novčanika pokazuje `MetaMask nije instaliran.`
- Saldo u sučelju: za račun `0xdcF5076728a1d8515C0b27A87FEba088D346f61C` lanac vraća `10000000`, a `jeAdministrator` je true. Saldo na Blockscoutu: `10000000` (6 decimala, ukupna količina tokena, jedan imatelj).
- Broj dodjela u tablici: `queryFilter` događaja `Transfer` od bloka 12242534 do zadnjeg vraća 1 redak. Na Etherscanu: jedna dodjela, događaj `Transfer` u transakciji `0xc8adbcf8b1596df43634fe22fd920ab067cf56eded9c780df8f7f605473a8747`. Razlog je prazan jer ugovor ne emitira vlastiti događaj dodjele.
- Zašto čitanje salda ne otvara MetaMask: `balanceOf` je poziv za čitanje preko providera, bez signera i bez `eth_sendTransaction`, pa novčanik ne traži potpis.
- Zašto čitanje ide od `blokObjave`, a ne od bloka 0: prije objave ugovora događaja nema, a javni čvorovi ograničavaju koliko blokova smije jedan `eth_getLogs`. Od bloka 12242534 do zadnjeg raspon je oko 46000 blokova i ovaj RPC ga je vratio.

## Vježba 8: slanje transakcija

Ugovor nije mijenjan. Obrazac zove `izdajLabCoin(primatelj, kolicina)`, jer ta funkcija piše na lanac i šalje `Transfer`. `dodijeliBodove` je `view`: provjeri ulogu i ne mijenja saldo ni povijest. Razlog iz obrasca ostaje u sučelju. Funkcija ga ne prima, pa ga nema ni u događaju.

Provjera koda prije slanja:

| Stavka | Zapis |
| --- | --- |
| Pisanje ide preko ugovora sa signerom, čitanje i dalje preko providera | vrijedi, `tokenZaPisanje` |
| `tx.hash` se pokaže prije `tx.wait()` | vrijedi, status `cekanje` |
| Saldo i povijest se čitaju nakon `tx.wait()` | vrijedi |
| Gumb je ugašen dok je status `potpis` ili `cekanje` | vrijedi |
| Nema ručnog `gasLimit` ni `gasPrice` | vrijedi |
| Status, hash i poruka se brišu pri promjeni računa | vrijedi |

- Pet ishoda i što sučelje pokaže za svaki:
  - Uspjeh. Administrator `0xdcF5076728a1d8515C0b27A87FEba088D346f61C`, primatelj `0x48D43A315EfCc7BE3566bD952A3c4C0cf1056fC0`, iznos 10, razlog Radionica. Sučelje: `Potvrdi u MetaMasku.` → `Čekam potvrdu.` i hash → `Potvrđeno u bloku 12336336.` Povijest dobije novi red, iznos `10000000`, razlog `—`. Saldo administratora ostaje `10000000` jer su tokeni mintani primatelju. Transakcija: https://sepolia.etherscan.io/tx/0x9585c160664880660c3734e68a84c45b9dbdbb083053d0113108d3cb7827b055
  - Ugovor odbija. Iznos 101, ne 99. Sučelje pokaže `Jedno izdavanje smije biti najvise 100 LBC.` prije prozora za potpis. Iznos 99 na ovom ugovoru prolazi, jer je granica 100.
  - Korisnik odbija. Ispravni podaci, u MetaMasku Reject. Sučelje pokaže `Transakcija je odbijena u MetaMasku.`
  - Neispravan unos. Adresa `0x123`. Sučelje pokaže `Adresa nije ispravna.` Ugovor se ne zove.
  - Nije administrator. Obrazac je sakriven s `v-if="novcanik.jeAdmin"`. Kad se taj uvjet makne i poziv pošalje račun koji nije administrator, sučelje pokaže poruku iz require: `Samo vlasnik ili administrator smije izdati.` Uvjet na obrascu ostaje vraćen.
- Što je AI napisao krivo: predložak vježbe traži funkciju `(adresa, iznos, razlog)`, poruku `Nisi administrator` i odbijanje iznosa 99. To nije ovaj ugovor. `dodijeliBodove` ne izdaje tokene. U kodu nije ostalo osvježavanje prije `wait()`, ručni gas ni ugovor bez signera. Komentare uz korake u `dodijeli` napisao je AI; na kontrolnoj točki ih treba znati prepričati.
- Etherscan uspješne dodjele:
  - From: `0xdcF5076728a1d8515C0b27A87FEba088D346f61C`, račun odabran u MetaMasku.
  - To na pregledu: `0xdb9B1e94B5b69Df7e401DDbedE43491141047dB3`, nije objava ugovora i nije adresa LabCoina. Transakcija je tip 4 (EIP-7702). MetaMask je račun delegirao, pa je vanjski poziv omot, a `izdajLabCoin` je unutra. Argumenti su adresa primatelja i iznos 10.
  - Logs: na `0x707877FbE5642D8552B0259bcfDDEF8bd2A11E04` događaj `Transfer` od nulte adrese prema `0x48D43A315EfCc7BE3566bD952A3c4C0cf1056fC0`, iznos `10000000`. Isti tip događaja kao dodjela iz skripte na Vježbi 6. Uz to ide `RedeemedDelegation` na adresi omota, ne na tokenu.
- Gas dodjele iz sučelja: 367511. Iz skripte (Vježba 6, `0xc8adbcf8b1596df43634fe22fd920ab067cf56eded9c780df8f7f605473a8747`): 243041. Nisu isti. Oba su prvi mint na novu adresu, pa ugovor upisuje novo mjesto. Sučelje je skuplje jer MetaMask uz mint šalje i delegaciju računa. Skripta zove token izravno. Razlog iz obrasca u transakciju ne ulazi, pa ne povećava gas.
- Zašto pokušaja s iznosom 99 nema na Etherscanu: na ovom ugovoru 99 bi prošao i bio bi na Etherscanu. Pokušaj kojeg nema je iznos 101. `eth_estimateGas` padne na `Jedno izdavanje smije biti najvise 100 LBC.` prije potpisa, transakcija se ne šalje i gas se ne troši.
- Što bi bilo da je provjera ovlasti samo u sučelju: sakriven obrazac ne zaustavlja poziv. Netko bi `izdajLabCoin` pozvao iz skripte ili izravno na ugovor i izdao tokene bez administratorskog računa. Provjera mora ostati u `require` ugovora.

