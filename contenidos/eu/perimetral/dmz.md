
**DMZ (zona desmilitarizatua)** · Kokapena: Sare-segmentu propioa, kanpoko eta barneko sarearen artean kokatua.

> Publikoa izan behar duena ezin da izan behar ez duenarekin bizi.

## Definizioa

Kanpotik eskuragarri dauden zerbitzuetarako segmentu isolatua, Internetetik eta barne saretik iragazketa-arauz bereizia. Zerbitzu horiek arriskuan jarriko direla onartzen du, eta erasotzailea orduan ez egotea lan-sarearen barruan.

## Nola funtzionatzen duen

1. Benetan agerian egon beharrekoak identifikatzea: web publikoa, sarrerako posta, hornitzaile-ataria edo kanpoko DNSa.
2. Segmentu propioan kokatzea, kanporako eta barrurako iragazketa espezifikoarekin.
3. Sarrera mugatzea: argitaratutako atakak bakarrik eta DMZko ekipoetaraino bakarrik.
4. Barrurako irteera ixtea: lehenetsita ezer ez, salbu noranzko bakarreko konexio zehatzak zerbitzu jakinetara.
5. Arrisku handieneko segmentu gisa zaintzea.

## Nola saihesten den

- Barrurako itzulera-arau zabalegiak: isolamendua izapide huts bihurtzen dute.
- Barne sarearekin partekatutako kredentzialak: sare-araurik gabe salto egiteko bidea ematen dute.
- Barne domeinuan integratutako zerbitzaria: bereizketaren zati handi bat baliogabetzen du.
- Mugarik gabeko irteera: exfiltrazioa eta agindu eta kontrol kanala errazten ditu.

## Adibide argigarria — Arbolantza Aseguruak

*Aseguru artekaritza · 2023*

Arbolantza Aseguruak 2023an bere bezero-ataria firewallz bereizitako DMZ batean kokatzen du. Barne sarea ez da handik eskuragarria eta diseinua formalki berrikusi zen.

Atariak polizen datu-basea kontsultatzen du, barne sarean dagoena. Arau bat irekitzen da: web zerbitzaritik datu-basera, ataka bakar bat eta helmuga bakar bat. Honaino, dena zuzen.

Akatsa kontuan dago. Zerbitzu-kontu bera da, pasahitz berarekin, beste hiru barne aplikazioena, eskema osoa irakurtzeko baimenarekin. Ataria arriskuan jartzean, DMZak sareari eusten dio baina ez kredentzialei: bide baimendua du daturaino.

> Mekanismoa azaltzeko eraikitako fikziozko egoera. Ez erakundea ez gertaerak ez dira errealak.

## Indartzen dituen propietateak

| Propietatea | Kontrol honek indartzen du? | Justifikazioa |
| --- | :---: | --- |
| Konfidentzialtasuna | Bai | Irismena mugatzen du: zerbitzari publikoak ez du barne sarbiderik ematen. |
| Osotasuna | Ez | Ez du edukia balioztatzen; jardun-eremua mugatzen du soilik. |
| Erabilgarritasuna | Bai | Inpaktua isolatzen du: erasoak ez du lan-sarea eramaten. |
| Autentikazioa | Ez | Sare-arkitektura da; nortasunak zerbitzu bakoitzari uzten dizkio. |
| Ez-arbuiatzea | Ez | Ez du egiletzarik jasotzen, baina irismena mugatzen laguntzen du. |

## Gomendatutako ezarpena

- DMZko zerbitzariek ez dute barne domeinukoa izan behar, ezta konturik partekatu ere.
- Barrurako arauak banan-banan definitzea, jatorri, helmuga, ataka eta arrazoiarekin.
- Irteera ezinbestekora mugatzea eta erregistratzen duen proxy bidez bideratzea.
- Segmentuaren kontu propioak, gutxieneko baimenekin eta pasahitz bereziarekin.
- DMZa arriskuan dagoen bezala monitorizatzea.

