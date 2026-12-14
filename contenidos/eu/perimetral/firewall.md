
**Firewall** · Kokapena: Sareen arteko muga. 3. eta 4. geruzak; belaunaldi berriko ereduetan, 7.a ere bai.

> Zein elkarrizketak hasteko eskubidea duen erabakitzen du.

## Definizioa

Bi sareren arteko trafikoa arau ordenatuekin iragazten duen sistema: pakete edo konexio bakoitza baimendu, abisuarekin errefusatu edo isilean baztertzen du. Ez du edukia aztertzen, zein komunikazio ezartzen den erabakitzen du soilik.

## Nola funtzionatzen duen

1. Politika definitzea: jatorria, helmuga, protokoloa, ataka eta ekintza dituen arau ordenatuen zerrenda.
2. Goitik behera ebaluatzea eta lehen bateragarria aplikatzea: ordena politika da.
3. Ezarritako konexioak gogoratzea: baimendutako erantzunak ez du arau propiorik behar.
4. Azken ekintza: baimendu, jakinarazpenarekin errefusatu edo erantzun gabe baztertu. Bazterketa isilak azterketa zailtzen du.
5. Erabaki esanguratsu oro erregistratzea. Erregistro hori izan ohi da erasoaren lehen froga.

## Nola saihesten den

- 443 atakaren gaineko agindu eta kontrol kanala: arau guztiak betetzen ditu.
- Barrutik abiarazitako konexioak: egoera-ikuskapenak trafikoa itzultzen du sarrerako araurik gabe.
- DNS edo HTTPS gaineko tunelak: ematen dutenaz bestelakoa garraiatzen dute.
- Firewalltik igarotzen ez diren bideak: baimendu gabeko haririk gabeko puntua edo barne mantentze-modema.

## Adibide argigarria — Txorierri Garraioak

*Salgaien garraioa · 2024*

Txorierri Garraioak 2024an bere perimetroko firewalla ordezkatzen du. Politika zaharra kopiatuz migratzen du, bederatzi urtez metatua, arauz arau berrikusi gabe.

Auditoriak berrehun eta hogeita hamaika arau zenbatzen ditu; hirurogeita hemezortzik ez zuten bat etortze bakar bat ere erregistratu hamabi hilabetetan. Haien artean, Internet osorantz zabalik zegoen arau bat urruneko mahaigaineko atakan, 2017an sortua arratsalde bat iraun zuen mantentze-lan baterako.

Garbiketak berrogeita sei arau uzten ditu. Ezabatutako hirurogeita hemezortzietako batek ere ez zuen gorabeherarik eragin: urteak zeramatzaten azalera handitzen, eragiketari ezer ekarri gabe.

> Mekanismoa azaltzeko eraikitako fikziozko egoera. Ez erakundea ez gertaerak ez dira errealak.

## Indartzen dituen propietateak

| Propietatea | Kontrol honek indartzen du? | Justifikazioa |
| --- | :---: | --- |
| Konfidentzialtasuna | Bai | Barne zerbitzua kanpotik eskuragarri ez izatea eragozten du. |
| Osotasuna | Ez | Ez du igarotzen uzten duenaren edukia egiaztatzen. |
| Erabilgarritasuna | Bai | Nahi ez den trafikoa baztertzen du baliabideak kontsumitu aurretik. |
| Autentikazioa | Ez | Helbidearen eta atakaren arabera erabakitzen du, ez nortasunaren arabera. |
| Ez-arbuiatzea | Ez | Konexioak dokumentatzen ditu, ez aplikazioko ekintzen egiletza. |

## Gomendatutako ezarpena

- Lehenetsitako ukapena: azken arauak lehenago baimendu gabeko guztia baztertzen du.
- Jatorri eta helmuga zehatzak; komodina saihestea, benetan publikoan izan ezik.
- Irteerako trafikoa ere kontrolatzea: alderantzizko konexioa ikusteko modu bakarra da.
- Politika urtean behin berrikustea, aldi baterako arauentzat iraungitze-datarekin.
- Erregistroa gailutik kanpo zentralizatzea, eta alerta planifikatu gabeko aldaketen aurrean.

