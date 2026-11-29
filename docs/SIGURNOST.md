# Sigurnosni pregled: [LabCoin]
| # | Provjera | Rezultat | Napomena |
|---|---|---|---|
| P1 | Za svaku funkciju koja mijenja stanje: tko je smije pozvati? Odgovara
li to matrici ovlasti u SPEC-u? | Problem | izdajLabCoin red 26 |
| P2 | Postoji li funkcija koja mijenja stanje, a nema nikakvu provjeru
pozivatelja? Je li to namjerno? | U redu | prenesiLabCoin red 36 |
| P3 | Koristi li ugovor igdje tx.origin? | U redu | tx.origin se ne pojavljuje. |
| P4 | Provjeravaju li se svi ulazi: nulta adresa, 0, najveći iznos, duljina
teksta? | U redu | izdajLabCoin provjerava nulu (red 27), prenesiLabCoin provjerava saldo (red 37), nultu adresu (red 38) i nulu (red 39). |
| P5 | Može li netko zaobići pravilo preko naslijeđene funkcije (npr.
transfer, transferFrom, approve, renounceOwnership)? | Problem | transferFrom je prekriven i uvijek pada (red 44 i 49),  |
| P6 | Ima li blok unchecked ili verziju Solidityja ispod 0.8? | U redu | Verzija je ^0.8.24 (red 2). |
| P7 | Ima li petlju preko niza koji raste? | U redu | mapping (red 16) |
| P8 | Ima li ugovor tajnu ili osobni podatak u varijabli? | U redu | Spremljene su samo adrese i zastavice administratora (red 16) |
| P9 | Emitira li svaka promjena ovlasti događaj? | Problem | prenesiVlasnistvo red 95 šalje OwnershipTransferred preko _transferOwnership. Promjena administratora ne šalje događaj: postaviAdministratora red 65, dodajAdministratora red 78, ukloniAdministratora red 88. |
| P10 | Što se dogodi ako vlasnik izgubi ključ ili pozove renounceOwnership? | Problem | Bez ključa nitko ne može pozvati prenesiVlasnistvo (red 93). |


## Nalazi AI pregledavača
| # | Nalaz | Ozbiljnost (AI) | Odluka | Razlog | Test |
|---|---|---|---|---|---|
| N1 | Vlasnik može ugasiti ulogu dok ključ još potpisuje | Ozbiljnost: srednja | Prihvaćen | | S1 |
| N2 | Naslijeđeni transfer pomiče najmanje jedinice i kvari provjeru salda | Ozbiljnost: niska | Prihvaćen | | S2 |
| N3 | Vlasnik ne može skinuti administratorsku zastavicu sa svoje adrese | Ozbiljnost: niska | Odbijen | | - |
| N4 | Pravila skupljanja ETH-a nemaju kod | Ozbiljnost: visoka | Odbijen | | - |

