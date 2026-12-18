export interface IturriaBabesa {
  izena: string;
  url: string;
}

export interface BabesKontzeptua {
  slug: string;
  izena: string;
  etiketa: string;
  laburpena: string;
  definizioa: string;
  adibidea: string;
  iturria: IturriaBabesa;
  kasua: {
    egoera: string;
    arazoa: string;
    araua: string[];
    neurria: string;
    iturria: IturriaBabesa;
  };
  fitxa: { eremua: string; balioa: string }[];
  iturriak: IturriaBabesa[];
}

export const BABES_KONTZEPTUAK: BabesKontzeptua[] = [
  {
    slug: 'rgpd',
    izena: 'RGPD',
    etiketa: 'Datu pertsonalen babeserako araudia',
    laburpena: 'Europar Batasunean pertsona fisikoen datuen tratamendua arautzen duen erregelamendua.',
    definizioa:
      'RGPD (Datuak Babesteko Erregelamendu Orokorra) Europar Batasuneko 2016/679 Erregelamendua da. Datu pertsonalak nola bildu, erabili, gorde eta partekatu arautzen du. Erakundeei gardentasuna, segurtasun egokia eta pertsonen eskubideak bermatzeko betebeharrak ezartzen dizkie. Datuak Europar Esparru Ekonomikotik kanpora eramatean ere babes-maila egokia bermatu behar da.',
    adibidea:
      'Meta Platforms Irelandek Europako eta Europako Esparru Ekonomikoko erabiltzaileen datu pertsonalak AEBetara transferitzen zituen. Irlandako Datuak Babesteko Batzordeak 2023ko maiatzean erabaki zuen transferentzia horiek ez zituztela RGPDren V. kapituluko baldintzak betetzen.',
    iturria: {
      izena: 'DPC — Meta Ireland ikerketaren amaierako erabakia (2023)',
      url: 'https://www.dataprotection.ie/en/news-media/press-releases/Data-Protection-Commission-announces-conclusion-of-inquiry-into-Meta-Ireland',
    },
    kasua: {
      egoera:
        'Sare sozial baten Europako erabiltzaileen datuak AEBetako enpresa-taldeko sistemetara transferitzen ziren.',
      arazoa:
        'DPCren arabera, erabilitako kontratu-klausulek eta neurri osagarriek ez zuten transferentziaren arriskua behar bezala konpontzen. Ez zen pasahitzen lapurreta izan: datuak beste herrialde batera eramateko legezko bermeak ziren auzia.',
      araua: ['RGPD'],
      neurria:
        'Transferentziak eten eta tratamendua RGPDren V. kapituluarekin bat etorrarazteko agindu zen. Ikasgaia: transferitu aurretik helmugako babes-maila eta berme juridiko-teknikoak aztertu, dokumentatu eta berrikusi.',
      iturria: {
        izena: 'Irlandako Datuak Babesteko Batzordea — 2023ko erabakia',
        url: 'https://www.dataprotection.ie/en/news-media/press-releases/Data-Protection-Commission-announces-conclusion-of-inquiry-into-Meta-Ireland',
      },
    },
    fitxa: [
      { eremua: 'Testuingurua', balioa: 'Enpresa: sare sozial baten online zerbitzua' },
      { eremua: 'Aplikatu beharreko araudia', balioa: 'RGPD, bereziki V. kapitulua (nazioarteko transferentziak)' },
      { eremua: 'Babestu beharreko datuak', balioa: 'EB/EEEko erabiltzaileen datu pertsonalak' },
      { eremua: 'Interesduna', balioa: 'Facebookeko EB/EEEko erabiltzaileak' },
      { eremua: 'Tratamenduaren arduraduna', balioa: 'Meta Platforms Ireland Limited' },
      { eremua: 'Sarbide-kontrola', balioa: 'Bai; baina kasu honetan eztabaidaren muina ez zen sarbidea, datuen nazioarteko transferentzia baizik.' },
      { eremua: 'Arriskuan dagoen segurtasun-printzipioa', balioa: 'Beste bat: legezkotasuna eta transferentziaren bermeak' },
      { eremua: 'Arrisku nagusia', balioa: 'Datuak behar adinako babesik gabeko jurisdikzio batera eramatea' },
      { eremua: 'Proposatutako neurri zuzentzailea', balioa: 'Transferentzia-mekanismoa eta helmugako arriskuak ebaluatzea; berme egokiak ez badaude, transferentzia etetea.' },
    ],
    iturriak: [
      { izena: 'DPC — Meta Ireland ikerketaren amaierako erabakia', url: 'https://www.dataprotection.ie/en/news-media/press-releases/Data-Protection-Commission-announces-conclusion-of-inquiry-into-Meta-Ireland' },
      { izena: 'EUR-Lex — 2016/679 (EB) Erregelamendua', url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
    ],
  },
  {
    slug: 'lssi',
    izena: 'LSSI',
    etiketa: 'Informazioaren gizarteko zerbitzuen araudia',
    laburpena: 'Espainiako legeak web-zerbitzuak, merkataritza elektronikoa eta komunikazio komertzialak arautzen ditu.',
    definizioa:
      'LSSI Informazioaren Gizarteko Zerbitzuei eta Merkataritza Elektronikoari buruzko 34/2002 Legea da. Espainian jarduten duten webgune eta zerbitzu digitalen hainbat betebehar arautzen ditu. Besteak beste, posta elektronikoz bidalitako publizitate-mezuei eta erabiltzaileen gailuetan informazioa gordetzeari buruzko arauak ditu. Aurretik bezero izandakoen antzeko produktuen kasuan salbuespen mugatu bat dago, eta baja emateko aukera erraza eta doakoa eskaini behar da.',
    adibidea:
      '2014an, DEVOLO SPAINek erabiltzaile bati Wi-Fi gailu bat iragartzen zion eskatu gabeko mezu elektroniko bat bidali zion. AEPDk ez zuen frogatutzat jo hartzaileak publizitatea jasotzeko baimena eman zuenik, eta LSSIren 21. artikulua urratu zela ebatzi zuen.',
    iturria: {
      izena: 'AEPD — DEVOLO SPAIN, S.L. ebazpena (A/00347/2014)',
      url: 'https://www.aepd.es/documento/a-00347-2014.pdf',
    },
    kasua: {
      egoera:
        'Enpresa batek Wi-Fi produktuen publizitatea bidali zion aurretik eskaerarik edo baimenik eman ez zuen pertsona bati.',
      arazoa:
        'Enpresak ez zuen frogatu pertsona posta-zerrendan bere borondatez harpidetu zenik. Helbide elektronikoa buletin-zerrendan egotea bakarrik ez zen baimenaren froga nahikoa izan.',
      araua: ['LSSI'],
      neurria:
        'Publizitatea baimendu dutenei bakarrik bidali, edo aurretiko kontratu-harremanaren eta antzeko produktuen salbuespen-baldintzak bete; kasu guztietan, baja emateko bide erraz eta doakoa eskaini. Enpresak gertakari horretan ohartarazpena jaso zuen, isunaren ordez.',
      iturria: {
        izena: 'AEPD — A/00347/2014 ebazpena',
        url: 'https://www.aepd.es/documento/a-00347-2014.pdf',
      },
    },
    fitxa: [
      { eremua: 'Testuingurua', balioa: 'Enpresa: sareko produktuak saltzen dituen enpresa' },
      { eremua: 'Aplikatu beharreko araudia', balioa: 'LSSI, 21. artikulua (komunikazio komertzialak)' },
      { eremua: 'Babestu beharreko datuak', balioa: 'Hartzailearen helbide elektronikoa eta publizitate-hobespena' },
      { eremua: 'Interesduna', balioa: 'Eskatu gabeko publizitate-mezua jaso zuen pertsona' },
      { eremua: 'Tratamenduaren arduraduna', balioa: 'DEVOLO SPAIN, S.L.' },
      { eremua: 'Sarbide-kontrola', balioa: 'Bai, posta-zerrenda baimendutako langileek soilik kudeatu behar dute; kasuko arazoa, ordea, baimenaren froga izan zen.' },
      { eremua: 'Arriskuan dagoen segurtasun-printzipioa', balioa: 'Beste bat: baimena, gardentasuna eta helburu-muga' },
      { eremua: 'Arrisku nagusia', balioa: 'Helbide elektronikoak publizitaterako erabiltzea, baimenik edo legezko salbuespenik gabe' },
      { eremua: 'Proposatutako neurri zuzentzailea', balioa: 'Baimenen erregistro frogagarria mantendu eta mezu bakoitzean baja erraz eta doakoa eskaini.' },
    ],
    iturriak: [
      { izena: 'AEPD — DEVOLO ebazpena (A/00347/2014)', url: 'https://www.aepd.es/documento/a-00347-2014.pdf' },
      { izena: 'BOE — 34/2002 Legea, 21. artikulua', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758' },
    ],
  },
  {
    slug: 'cookieak',
    izena: 'Cookieak',
    etiketa: 'Nabigatzailean gordetako informazioa',
    laburpena: 'Webgune batek nabigatzailean gordetzen dituen datu txikiak dira; saioak, hobespenak edo jarraipena kudea ditzakete.',
    definizioa:
      'Cookiea webgune batek erabiltzailearen nabigatzailean gorde eta gero irakur dezakeen informazio txikia da. Saioa mantentzeko edo hizkuntza gogoratzeko erabil daiteke; beste batzuek, berriz, jarduera aztertu edo publizitate pertsonalizatua egiteko balio dute. Cookie guztiek ez dute baimen bera behar: zerbitzua emateko teknikoki beharrezkoak direnak salbuetsita egon daitezke. Beharrezkoak ez diren cookieetarako, informazioa eman eta baimen balioduna lortu behar da.',
    adibidea:
      'Planet49 enpresaren online zozketa batean, publizitate-jarraipenerako cookieen laukitxoa aurrez markatuta zegoen. Europar Batasuneko Justizia Auzitegiak ebatzi zuen horrek ez zuela baimen aktibo eta baliozkorik adierazten; erabiltzaileak argi aukeratu behar zuen.',
    iturria: {
      izena: 'EBko Justizia Auzitegia — Planet49, C-673/17',
      url: 'https://curia.europa.eu/site/upload/docs/application/pdf/2019-10/cp190125en.pdf',
    },
    kasua: {
      egoera:
        'Promozio-joko batean parte hartzeko formularioak publizitate-kokien erabilera onartzen zuen aurrez markatutako lauki baten bidez.',
      arazoa:
        'Parte-hartzaileak ez zuen cookie horietarako aukera aktiborik egin. Auzitegiak, gainera, esan zuen erabiltzaileari cookieen iraupenari eta hirugarrenek haietara sarbidea izateari buruzko informazioa eman behar zaiola.',
      araua: ['Konfidentzialtasuna', 'RGPD', 'LSSI'],
      neurria:
        'Aurrez markatutako laukirik ez erabili; beharrezkoak ez diren cookieak baimena eman arte ez aktibatu; onartu eta baztertzeko aukerak antzeko ikusgarritasunez eman; helburua, iraupena eta hirugarrenen sarbidea azaldu. Kasu historikoa Alemanian epaitu zen; hemen aipatutako LSSI Espainiako webguneetarako erreferentzia da.',
      iturria: {
        izena: 'EBko Justizia Auzitegia — Planet49 (2019)',
        url: 'https://curia.europa.eu/site/upload/docs/application/pdf/2019-10/cp190125en.pdf',
      },
    },
    fitxa: [
      { eremua: 'Testuingurua', balioa: 'Merkataritza elektronikoa / promozio-jokoa duen webgunea' },
      { eremua: 'Aplikatu beharreko araudia', balioa: 'Cookieen inguruko Europako pribatutasun-arauak; Espainian, LSSIren 22.2 artikulua eta, datu pertsonalak tratatzen direnean, RGPD' },
      { eremua: 'Babestu beharreko datuak', balioa: 'Cookie-identifikatzaileak, nabigazio-ohiturak eta publizitate-hobespenak' },
      { eremua: 'Interesduna', balioa: 'Online jokoan edo webgunean sartu zen erabiltzailea' },
      { eremua: 'Tratamenduaren arduraduna', balioa: 'Planet49 GmbH; cookieetara sarbidea zuten bazkideek ere beren rola izan zezaketen' },
      { eremua: 'Sarbide-kontrola', balioa: 'Bai; hirugarrenen sarbidea mugatu eta gardentasunez azaldu behar da.' },
      { eremua: 'Arriskuan dagoen segurtasun-printzipioa', balioa: 'Konfidentzialtasuna; baimen balioduna eta pribatutasuna ere jokoan daude.' },
      { eremua: 'Arrisku nagusia', balioa: 'Erabiltzailearen nabigazioaren jarraipena egitea, hark baimen informatua eman gabe' },
      { eremua: 'Proposatutako neurri zuzentzailea', balioa: 'Baimena aktiboki eskatu, cookie ez-beharrezkoak blokeatu aukeratu arte, eta informazioa argi eman.' },
    ],
    iturriak: [
      { izena: 'EBko Justizia Auzitegia — Planet49, C-673/17', url: 'https://curia.europa.eu/site/upload/docs/application/pdf/2019-10/cp190125en.pdf' },
      { izena: 'AEPD — Cookieen gida', url: 'https://www.aepd.es/guias/guia-cookies.pdf' },
      { izena: 'BOE — LSSI, 22.2 artikulua', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758' },
    ],
  },
  {
    slug: 'datu-ihesa',
    izena: 'Datu-ihesa',
    etiketa: 'Datu pertsonalen segurtasun-urraketa',
    laburpena: 'Datuak ustekabean edo baimenik gabe galtzea, aldatzea, ezagutaraztea edo eskuratzea.',
    definizioa:
      'Datu-ihesa datu pertsonalen segurtasun-urraketa da. Datuak ustekabean edo legez kontra suntsitu, galdu, aldatu, ezagutarazi edo eskuragarri jartzen direnean gertatzen da. Ez da beharrezkoa frogatzea norbaitek datuak benetan erabili dituenik: gailu bat edo datu-base bat galtzeak ere arriskua sor dezake. Arduradunak urraketa dokumentatu behar du eta, arriskua badago, kontrol-agintaritzari jakinarazi; arrisku handia dagoenean, kaltetuei ere bai.',
    adibidea:
      'Las Palmas-eko estetika-klinika bateko telefonoa lapurtu zuten; barruan pazienteen argazki intimoak eta osasun-datuak zeuden. Gailua itzalita eta pasahitzez babestuta zegoen, eta ez zen datuen erabileraren frogarik aurkitu. Hala ere, AEPDk segurtasun-neurriak desegokiak zirela ebatzi zuen.',
    iturria: {
      izena: 'AEPD — POZO LIMPIO SL, PA-00002-2023',
      url: 'https://www.aepd.es/documento/pa-00002-2023.pdf',
    },
    kasua: {
      egoera:
        'Harrerako langilea une batez kanpoan zela, klinikako telefonoa hartu zuten. AEPDren ebazpenak 150 paziente ingururi buruzko identifikazio-, kontaktu-, irudi- eta osasun-datuak aipatzen ditu; adingabeak ere bazeuden.',
      arazoa:
        'Telefonoak PINa eta eredua zituen eta itzalita zegoen; ez zen datuak eskuratu edo argitaratu izanaren frogarik aurkitu. Hala ere, gailua publikoa zen eremu batean uztea nahikoa izan zen hura lapurtzeko, eta AEPDk RGPDren 32. artikuluko segurtasun-neurrien betebeharra urratu zela ebatzi zuen.',
      araua: ['Konfidentzialtasuna', 'RGPD'],
      neurria:
        'Argazkiak gailu pertsonal edo harrerako telefonoetan ez gorde; erabili enpresak kudeatutako gailu babestuak, zifratzea, urruneko ezabaketa eta sarbide mugatua. AEPDk pazienteei jakinaraztea agindu zuen; ondoren, enpresari ohartarazpena eman zion, isunik jarri gabe.',
      iturria: {
        izena: 'AEPD — PA-00002-2023 ebazpena',
        url: 'https://www.aepd.es/documento/pa-00002-2023.pdf',
      },
    },
    fitxa: [
      { eremua: 'Testuingurua', balioa: 'Enpresa: estetika-klinika' },
      { eremua: 'Aplikatu beharreko araudia', balioa: 'RGPD, 32. artikulua (tratamenduaren segurtasuna); 34. artikulua (interesdunei jakinaraztea, arrisku handia dagoenean)' },
      { eremua: 'Babestu beharreko datuak', balioa: 'Identifikazio- eta kontaktu-datuak, irudi intimoak eta osasun-datuak' },
      { eremua: 'Interesduna', balioa: 'Klinikako pazienteak; 150 inguru, adingabeak barne' },
      { eremua: 'Tratamenduaren arduraduna', balioa: 'POZO LIMPIO SL (LaOal Vecindario)' },
      { eremua: 'Sarbide-kontrola', balioa: 'Bai: telefonoak PINa eta eredua zituen; baina gailuaren zaintza fisikoa eta erabilera ez ziren egokiak.' },
      { eremua: 'Arriskuan dagoen segurtasun-printzipioa', balioa: 'Konfidentzialtasuna' },
      { eremua: 'Arrisku nagusia', balioa: 'Datu sentikorrak hirugarrenek ikustea edo zabaltzea; ebazpenak ez zuen benetako sarbiderik frogatu.' },
      { eremua: 'Proposatutako neurri zuzentzailea', balioa: 'Gailuak eremu publikoetatik kanpo gorde, zifratu, gutxieneko langileei sarbidea eman eta argazkiak kudeatutako sistema seguru batera azkar transferitu.' },
    ],
    iturriak: [
      { izena: 'AEPD — PA-00002-2023 ebazpena', url: 'https://www.aepd.es/documento/pa-00002-2023.pdf' },
      { izena: 'AEPD — Zer da datu pertsonalen segurtasun-urraketa?', url: 'https://www.aepd.es/preguntas-frecuentes/2-tus-obligaciones-como-responsable-del-tratamiento/11-brechas-de-datos-personales/FAQ-0232-que-es-una-violacion-de-seguridad-de-los-datos-brecha-de-datos-personales' },
      { izena: 'EUR-Lex — RGPD, 33. eta 34. artikuluak', url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
    ],
  },
  {
    slug: 'sarbide-kontrola',
    izena: 'Sarbide-kontrola',
    etiketa: 'Nork zer egin dezakeen zehaztea',
    laburpena: 'Identitatea egiaztatu eta erabiltzaile bakoitzari behar dituen baimenak soilik ematen dizkio.',
    definizioa:
      'Sarbide-kontrolak zehazten du nork, zer baliabidetan eta zer ekintza egin dezakeen. Identitatea autentifikatzen du (adibidez, pasahitzaz eta MFAz) eta baimenak egiaztatzen ditu. Pribilegio txikienaren printzipioak beharrezko baimenak soilik ematea eskatzen du. Kontuak aldizka berrikusi eta erabiltzen ez direnak desgaitu behar dira.',
    adibidea:
      '2021ean, errusiar estatuko erasotzaileek GKE baten kontu inaktibo bat pasahitz aurreikusgarri batekin eskuratu zuten. MFA gailu berri bat berriz erregistratzeko aukera ematen zuen lehenetsitako konfigurazioak erasotzaileei kontuan sartzen lagundu zien.',
    iturria: {
      izena: 'CISA/FBI — AA22-074A segurtasun-oharra',
      url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-074a',
    },
    kasua: {
      egoera:
        'GKE bateko kontu bat denbora luzez erabili gabe zegoen. Active Directoryn aktibo geratu zen, Duo MFA sisteman erregistrorik ez bazuen ere.',
      arazoa:
        'Erasotzaileek pasahitz aurreikusgarria asmatu, MFA gailu berria erregistratu eta sarean sartu ziren. Ondoren PrintNightmare ahultasuna baliatu zuten administratzaile-pribilegioak lortzeko, MFA desgaitzeko konfigurazio-aldaketak egin eta hodeiko kontuetara eta posta elektronikora heldu ziren; dokumentuak atera zituzten.',
      araua: ['Sarbide-kontrola', 'Konfidentzialtasuna'],
      neurria:
        'Kontu inaktiboak direktorioan eta MFA sisteman batera desgaitu; pasahitz sendo eta bakarrak eskatu; MFAren berriz-erregistroa eta “fail open” konfigurazioa kontrolatu; administratzaile-baimenak mugatu; eta ezagunak diren ahultasunak adabakiz itxi.',
      iturria: {
        izena: 'CISA/FBI — Russian State-Sponsored Cyber Actors (AA22-074A)',
        url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-074a',
      },
    },
    fitxa: [
      { eremua: 'Testuingurua', balioa: 'Erakundea: gobernuz kanpoko erakundea (GKE)' },
      { eremua: 'Aplikatu beharreko araudia', balioa: 'Erakundearen sarbide-politika eta RGPDren 32. artikuluko segurtasun-betebeharrak' },
      { eremua: 'Babestu beharreko datuak', balioa: 'Hodeiko kontuak, posta elektronikoa eta erakundearen dokumentuak' },
      { eremua: 'Interesduna', balioa: 'Langileak eta erakundeak kudeatzen dituen pertsonen datuak; oharrak ez du zehazten zein datu edo pertsona zeuden dokumentuetan.' },
      { eremua: 'Tratamenduaren arduraduna', balioa: 'Erasoa jasan zuen GKEa' },
      { eremua: 'Sarbide-kontrola', balioa: 'Ez zen egokia: kontu inaktiboa ez zen desgaitu, pasahitza aurreikusgarria zen eta MFA berriz erregistratzeko aukera ahulegia zen.' },
      { eremua: 'Arriskuan dagoen segurtasun-printzipioa', balioa: 'Konfidentzialtasuna' },
      { eremua: 'Arrisku nagusia', balioa: 'Baimenik gabeko kontu batetik sarean sartu, pribilegioak handitu eta dokumentuak kanporatzea' },
      { eremua: 'Proposatutako neurri zuzentzailea', balioa: 'Kontu inaktiboak desgaitu, MFA indartu eta haren konfigurazioa berrikusi, sarbideak gutxieneko pribilegioz eman eta sistemak eguneratu.' },
    ],
    iturriak: [
      { izena: 'CISA/FBI — AA22-074A segurtasun-oharra', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-074a' },
    ],
  },
];
