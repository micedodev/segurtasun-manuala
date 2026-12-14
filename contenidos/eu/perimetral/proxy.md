
**Proxy (bitartekari-zerbitzaria)** · Kokapena: Aplikazio-geruza, bezeroaren eta helmugako zerbitzariaren artean tartekatua.

> Zer eskatzen den begiratzen du, ez nora bakarrik.

## Definizioa

Bezeroaren izenean eskatzen duen zerbitzaria. Konexioa amaitu eta berrabiarazten duenez, edukia aztertzen du, politikak aplikatzen ditu, cachea gordetzen du eta eskaera bakoitza erregistratzen du; alderantzizko aldaeran zerbitzaria babesten du, erabiltzailea beharrean.

## Nola funtzionatzen duen

1. Bezeroak proxyari eskatzea helmugari beharrean, konfigurazio esplizituz edo modu gardenean.
2. Politika egiaztatzea: helmugaren kategoria, ospea, eduki mota, erabiltzailea eta ordu-tartea.
3. Baimenduz gero, proxyak berak irekitzea konexioa eta erantzuna berreskuratzea.
4. Itzulitako edukia aztertzea, antimalware motorrera bidaltzea eta politika urratzen duena blokeatzea.
5. Erantzuna itzultzea eta eskaera osoa erregistratzea, erabiltzaile identifikatuei lotuta.

## Nola saihesten den

- Aztertu gabeko trafiko zifratua: TLS amaierarik gabe, helmugaren izena besterik ez du ikusten.
- Sistemaren proxy konfigurazioa saihesten duten aplikazioak, firewallak uzten badie zuzenean irteten direnak.
- Bitartekari gisa erabilitako helmuga fidagarriak: karga maltzurra duen biltegiratze legitimoa.
- Proxyak kudeatzen ez dituen protokoloen tunelak, DNS esaterako.

## Adibide argigarria — Elorrio Ingurumen Zerbitzuak

*Ingurumen zerbitzuak · 2025*

Elorrio Ingurumen Zerbitzuek 2025ean kategorien araberako iragazketa duen proxy bat ezartzen dute bulego-sarerako. Nabigatzaileetako konfigurazio automatikoaz hedatzen dute, eta firewallak zuzeneko irteera uzten du 80 eta 443 ataketatik.

Lau hilabetez, txostenek erabilera bikaina erakusten dute. Ez dute erakusten handik igarotzen ez den trafikoa: bi ekipotako sinkronizazio-aplikazio batek sistemaren konfigurazioa saihesten du eta bere kabuz irteten da.

Arazoa firewallaren bolumena proxyarenarekin alderatzean agertzen da. Aldea, guztizkoaren ehuneko hamaika, aztertu gabeko konexioak dira. Zuzenketa: zuzeneko irteera ixtea, proxya ez zen guztiarentzat.

> Mekanismoa azaltzeko eraikitako fikziozko egoera. Ez erakundea ez gertaerak ez dira errealak.

## Indartzen dituen propietateak

| Propietatea | Kontrol honek indartzen du? | Justifikazioa |
| --- | :---: | --- |
| Konfidentzialtasuna | Bai | Baimendu gabeko irteera eragozten du eta nork zer bidaltzen duen jasotzen du. |
| Osotasuna | Bai | Deskarga maltzurrak blokeatzen ditu ekipora iritsi aurretik. |
| Erabilgarritasuna | Bai | Cacheak kanpoko trafikoa murrizten du; alderantzizkoak zerbitzaria babesten du. |
| Autentikazioa | Bai | Erabiltzailea identifikatzen du irteera eman aurretik. |
| Ez-arbuiatzea | Bai | Eskaera bakoitza erabiltzaile autentikatuari lotzen dio, dataz eta edukiz. |

## Gomendatutako ezarpena

- Zuzeneko irteera firewallan itxita: proxytik igarotzen ez dena ez da ateratzen.
- Erabiltzailea proxyan autentikatzea, erregistroak trazabilitate-balioa izan dezan.
- Trafiko zifratua irizpidez ikuskatzea, banka edo osasuna kanpo utzita.
- Alderantzizko proxya argitaratutakoen aurrean, eskaera-mugarekin eta aplikazio-iragazketarekin.
- Erregistroak araudiak eskatzen duen epean gordetzea, proxytik bereizitako sisteman.

