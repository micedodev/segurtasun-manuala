
**VPN (sare pribatu birtuala)** · Kokapena: Sare publikoaren gaineko tunela. 3. geruza IPsec-ekin, edo aplikazio-geruza TLS gainean.

> Sare pribatu bat pribatua ez den azpiegitura baten gainean.

## Definizioa

Konfiantzazkoa ez den sare baten gainean bi muturren artean kanal zifratu eta autentikatu bat sortzen du. Hortik doana irakurtezina eta aldaezina da atzematen duenarentzat.

## Nola funtzionatzen duen

1. Muturren elkarrekiko autentikazioa, ziurtagiriz, aurrez partekatutako gakoz edo bigarren faktoredun kredentzialez.
2. Saioko gakoak negoziatzea: trafiko guztia harrapatuta ere ezin dira gero ondorioztatu.
3. Kapsulatzea: jatorrizko pakete bakoitza zifratu eta urruneko muturrera zuzendutako beste batean biltzea.
4. Bi muturren helbideak bakarrik erakutsiz bidaiatzea, benetako jatorria eta helmuga ezkutatuta.
5. Helmugan deskapsulatu eta osotasuna egiaztatzea. Bidean aldatutako pakete oro baztertzen du.

## Nola saihesten den

- Mutur arriskutsua: tunelak igarobidea babesten du, ez muturreko ekipoa.
- Bigarren faktorerik gabeko VPN kredentzial lapurtuak: tunela sarrera-ate zifratu bihurtzen dute.
- Tunel zatitu gaizki konfiguratua: trafikoaren zati bat tokiko sare ez fidagarritik irteten da.
- VPN kontzentragailu ahula: Interneten argitaratutako zerbitzu bat da, besteak bezala.

## Adibide argigarria — Basalde Nekazaritza

*Nekazaritza kooperatiba · 2025*

Basalde Nekazaritzak 2025ean VPN sarbidea zabaltzen du landa-lanean diharduten hogei pertsonarentzat. Tunel zatituarekin: korporaziokoa bakarrik doa tuneletik; gainerakoa tokiko konexiotik.

Erabakia errendimenduagatik hartu zen eta arrazoizkoa da. Arazoa landa-ostatu baten sare partekatura konektatutako eramangarri batek DHCP bidez beste bezero batek kontrolatzen duen izen-zerbitzari bat jasotzen duenean agertzen da. Korporazioko kontsultak tuneletik doaz; izenen ebazpena, ez.

Xehetasun horrek hornitzaile-ataria tuneletik kanpoko kopia batera birbideratzen du. Zifratzeak konfiguratuta zegoen bezala funtzionatu zuen. Huts egin zuena zein trafikok sartu behar zuen erabakitzea izan zen.

> Mekanismoa azaltzeko eraikitako fikziozko egoera. Ez erakundea ez gertaerak ez dira errealak.

## Indartzen dituen propietateak

| Propietatea | Kontrol honek indartzen du? | Justifikazioa |
| --- | :---: | --- |
| Konfidentzialtasuna | Bai | Zifratzeak edukia irakurtezin bihurtzen du igarobidea atzematen duenarentzat. |
| Osotasuna | Bai | Pakete bakoitzak bideko aldaketa oro detektatu eta baztertzen du. |
| Erabilgarritasuna | Ez | Ez du ahalmenik ekartzen; sarbidea puntu bakarrean biltzen du. |
| Autentikazioa | Bai | Bi muturren nortasuna ezartzen du datu-byte oro baino lehen. |
| Ez-arbuiatzea | Ez | Tunelaren muturra egiaztatzen du, ez barne ekintzak. |

## Gomendatutako ezarpena

- Bigarren faktorea derrigorrezkoa urruneko sarbidean; ekipo-ziurtagiriak egoitzen arteko tunel iraunkorretan.
- Tunel osoa ekipo korporatiboetan edo izenen ebazpena tuneletik behartuta.
- Ekipoa egiaztatzea sarbidea eman aurretik: eguneratua, zifratuta eta babestuta.
- Sarbidea profilka ematea, ez sare osora.
- Kontzentragailua perimetro-lehentasunarekin adabakitzea: Interneten argitaratuta dago.

