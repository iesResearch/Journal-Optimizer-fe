export interface JournalSpotlight {
  youtube?: string
  iestory?: string
  facebook?: string
  wechat?: string
  x?: string
  DergiPark?: string
  TRDizin?: string
}

const data: Record<string, JournalSpotlight> = {
  '02567679': {
    youtube: 'https://www.youtube.com/@iesResearchConsulting/search?query=Chinese%20Journal%20of%20Polymer%20Science',
    iestory: 'https://iesresearch.solutions/?s=%22Chinese+Journal+of+Polymer+Science%22&id=27736&post_type=ieresearch',
    facebook: 'https://www.facebook.com/Journalofpolymerscience/',
  },
  '10018042': {
    youtube: 'https://www.youtube.com/@iesResearchConsulting/search?query=Nuclear%20Science%20and%20Techniques',
    iestory: 'https://iesresearch.solutions/?s=%22Nuclear+Science+and+Techniques%22&id=27736&post_type=ieresearch',
    facebook: 'https://www.facebook.com/nstscience/',
    wechat: `10018042_wechat.jpg`,
  },
  '2515964X': {
    iestory: 'https://iesresearch.solutions/?s=%22Journal+of+Asian+Business+and+Economic+Studies%22&id=27736&post_type=ieresearch',
    facebook: 'https://www.facebook.com/jabes.ueh.edu.vn/',
  },
  '2523899X': {
    facebook: 'https://www.facebook.com/currentmedicalscience/',
  },
  '2056306X': {
    iestory: 'https://iesresearch.solutions/?s=%22Zoological+Letters%22&id=27736&post_type=ieresearch',
    facebook: 'https://www.facebook.com/SocietyZsj/',
    x: 'https://x.com/ZL_Zsj/',
  },
  '26436728': {
    iestory: 'https://iesresearch.solutions/?s=%22Accounts+of+Materials+Research%22&id=27736&post_type=ieresearch',
    facebook: 'https://www.facebook.com/AccountsofMaterialsResearch/',
    x: 'https://x.com/AMR_discovery',
  },

  // ! HW 說這些要改到 DergiPark 和 TRDizin 顯示，所以確定的話以下可以刪除
  // '10151818': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iutarih',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/451/tarih-dergisi',
  // },
  // '10153918': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/jfpanu',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/10/ankara-universitesi-eczacilik-fakultesi-dergisi',
  // },
  // '10169172': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/jmd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/222/jeoloji-muhendisligi-dergisi',
  // },
  // '10188851': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/zfdergi',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/177/ege-universitesi-ziraat-fakultesi-dergisi',
  // },
  // '10191941': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/marumj',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/63/marmara-medical-journal',
  // },
  // '13000861': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/auvfd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/161/ankara-universitesi-veteriner-fakultesi-dergisi',
  // },
  // '13001884': {
  //   DergiPark: 'https://dergipark.org.tr/tr/pub/gazimmfd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/274/gazi-universitesi-muhendislik-mimarlik-fakultesi-dergisi',
  // },
  // '13003356': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tekstilvekonfeksiyon',
  // },
  // '13003453': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tjce',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/307/teknik-dergi',
  // },
  // '13003984': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/millifolklor',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/635/milli-folklor-dergisi',
  // },
  // '13004182': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/fabadeczacilik',
  // },
  // '13007491': {
  //   DergiPark: 'https://dergipark.org.tr/tr/pub/fe',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/699/folkloredebiyat',
  // },
  // '13007580': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ankutbd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/162/tarim-bilimleri-dergisi',
  // },
  // '13007599': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/teksmuh',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/310/tekstil-ve-muhendis',
  // },
  // '13008552': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/dad',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/358/dilbilim-arastirmalari-dergisi',
  // },
  // '13008757': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tjpr',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/33/fizyoterapi-rehabilitasyon',
  // },
  // '13010522': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/auifd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/777/ankara-universitesi-ilahiyat-fakultesi-dergisi',
  // },
  // '13010549': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/bilig',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/425/bilig-turk-dunyasi-sosyal-bilimler-dergisi',
  // },
  // '13012894': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/yerbilimleri',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/327/yerbilimleri',
  // },
  // '13013289': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/isad',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/667/islam-arastirmalari-dergisi',
  // },
  // '13019724': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ijot',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/3549/international-journal-of-thermodynamics',
  // },
  // '13021370': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tpdrd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/378/turk-psikolojik-danisma-ve-rehberlik-dergisi',
  // },
  // '13025600': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/milliegitim',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/522/milli-egitim',
  // },
  // '13025805': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/cumudj',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/717/cumhuriyet-dental-journal',
  // },
  // '13026011': {
  //   DergiPark: 'https://dergipark.org.tr/tr/pub/turkbilig',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/390/turkbilig',
  // },
  // '13026488': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tojde',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/571/the-turkish-online-journal-of-distance-education',
  // },
  // '13027050': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/jotaf',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/541/tekirdag-ziraat-fakultesi-dergisi',
  // },
  // '13027840': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ktppdergisi',
  // },
  // '13033123': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iuoba',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/435/osmanli-bilimi-arastirmalari',
  // },
  // '13035546': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tarekoder',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/436/tarim-ekonomisi-dergisi',
  // },
  // '13038605': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/teddergi',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1427/tiyatro-elestirmenligi-ve-dramaturji-bolumu-dergisi',
  // },
  // '13041088': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tjph',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1059/turkiye-halk-sagligi-dergisi',
  // },
  // '13044915': {
  //   DergiPark: 'https://dergipark.org.tr/tr/pub/gazimmfd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/274/gazi-universitesi-muhendislik-mimarlik-fakultesi-dergisi',
  // },
  // '13047175': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/uidergisi',
  // },
  // '13047191': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/sigma',
  // },
  // '13047205': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/sigma',
  // },
  // '13047310': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/uidergisi',
  // },
  // '13047582': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/akademik-gida',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1036/akademik-gida',
  // },
  // '13049054': {
  //   DergiPark: 'https://dergipark.org.tr/tr/pub/pediatri',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/242/guncel-pediatri',
  // },
  // '13055577': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/sosyoekonomi',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/690/sosyoekonomi',
  // },
  // '13056441': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iuitfd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/499/istanbul-tip-fakultesi-dergisi',
  // },
  // '13066048': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ieja',
  // },
  // '13066137': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/vetsci',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/239/ataturk-universitesi-veteriner-bilimleri-dergisi',
  // },
  // '13068202': {
  //   DergiPark: 'https://dergipark.org.tr/tr/pub/msydergi',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/587/memleket-siyaset-yonetim',
  // },
  // '13068253': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tkhcbva',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/607/turk-kulturu-ve-haci-bektas-veli-arastirma-dergisi',
  // },
  // '13075624': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iejg',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/907/international-electronic-journal-of-geometry',
  // },
  // '13080865': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/patd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1344/pamukkale-tip-dergisi',
  // },
  // '13082817': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/auvfd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/161/ankara-universitesi-veteriner-fakultesi-dergisi',
  // },
  // '13085581': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/intjecse',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1028/international-journal-of-early-childhood-special-education',
  // },
  // '13086308': {
  //   DergiPark: 'https://dergipark.org.tr/tr/pub/pediatri',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/242/guncel-pediatri',
  // },
  // '13087576': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/yyutbd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/644/yuzuncu-yil-universitesi-tarim-bilimleri-dergisi',
  // },
  // '13087584': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/yyutbd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/644/yuzuncu-yil-universitesi-tarim-bilimleri-dergisi',
  // },
  // '13088122': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/bitkorb',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/165/bitki-koruma-bulteni',
  // },
  // '13090356': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/psbd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/825/pamukkale-spor-bilimleri-dergisi',
  // },
  // '13091719': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/is',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1072/ilahiyat-studies-a-journal-on-islamic-and-religious-studies',
  // },
  // '13091786': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/is',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1072/ilahiyat-studies-a-journal-on-islamic-and-religious-studies',
  // },
  // '13092057': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/auifd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/777/ankara-universitesi-ilahiyat-fakultesi-dergisi',
  // },
  // '13093924': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/gephyra',
  // },
  // '13094173': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/historystudies',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/766/history-studies',
  // },
  // '13094483': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/omujecm',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1027/journal-of-experimental-and-clinical-medicine',
  // },
  // '13094688': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/historystudies',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/766/history-studies',
  // },
  // '13095129': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/omujecm',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1027/journal-of-experimental-and-clinical-medicine',
  // },
  // '13096591': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tojqi',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/884/turkish-online-journal-of-qualitative-inquiry',
  // },
  // '13098055': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ijefs',
  // },
  // '13099108': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/jsser',
  // },
  // '13099469': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/marumj',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/63/marmara-medical-journal',
  // },
  // '21460108': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/jabs',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/530/journal-of-applied-biological-sciences',
  // },
  // '21460353': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/rigeo',
  // },
  // '21460744': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ijebeg',
  // },
  // '21461147': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/twmsjaem',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1052/twms-turkic-world-mathematical-society-journal-of-applied-and-engineering-mathematics',
  // },
  // '21461511': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ijot',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/3549/international-journal-of-thermodynamics',
  // },
  // '21462852': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/cumudj',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/717/cumhuriyet-dental-journal',
  // },
  // '21464553': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ijeeep',
  // },
  // '21465894': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/jotaf',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/541/tekirdag-ziraat-fakultesi-dergisi',
  // },
  // '21467757': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/allazimuth',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1042/all-azimuth-a-journal-of-foreign-policy-and-peace',
  // },
  // '21468087': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/millifolklor',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/635/milli-folklor-dergisi',
  // },
  // '21470510': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/teksmuh',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/310/tekstil-ve-muhendis',
  // },
  // '21471762': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/gujs',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1208/gazi-university-journal-of-science',
  // },
  // '21474249': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ejss',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1880/eurasian-journal-of-soil-science',
  // },
  // '21476268': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/mathenot',
  // },
  // '21477361': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/rastmd',
  // },
  // '21477531': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/rastmd',
  // },
  // '21479100': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ahtr',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1002/advances-in-hospitality-and-tourism-research-ahtr',
  // },
  // '21479615': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/vetsci',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/239/ataturk-universitesi-veteriner-bilimleri-dergisi',
  // },
  // '21479895': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tkhcbva',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/607/turk-kulturu-ve-haci-bektas-veli-arastirma-dergisi',
  // },
  // '21480109': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tjpr',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/33/fizyoterapi-rehabilitasyon',
  // },
  // '21481830': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tjmcs',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2311/turkish-journal-of-mathematics-and-computer-science',
  // },
  // '21483582': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iuarts',
  // },
  // '21483736': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ecjse',
  // },
  // '21485704': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/omad',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1634/osmanli-mirasi-arastirmalari-dergisi',
  // },
  // '21486123': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/per',
  // },
  // '21486905': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ijsm',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1135/international-journal-of-secondary-metabolite',
  // },
  // '21487316': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ahtr',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1002/advances-in-hospitality-and-tourism-research-ahtr',
  // },
  // '21487847': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/thermal',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/911/journal-of-thermal-engineering',
  // },
  // '21489297': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ankutbd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/162/tarim-bilimleri-dergisi',
  // },
  // '21489637': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/nveo',
  // },
  // '21490120': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/jotcsa',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1053/journal-of-the-turkish-chemical-society-section-a-chemistry',
  // },
  // '21491135': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ejal',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/902/eurasian-journal-of-applied-linguistics',
  // },
  // '21495637': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ejfe',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1804/european-journal-of-forest-engineering',
  // },
  // '21497222': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/jcnos',
  // },
  // '21658714': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/eujer',
  // },
  // '22186816': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/azerjmath',
  // },
  // '22219501': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/azerjmath',
  // },
  // '24587982': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iuoba',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/435/osmanli-bilimi-arastirmalari',
  // },
  // '24588806': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/hujpharm',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/47/hacettepe-universitesi-eczacilik-fakultesi-dergisi',
  // },
  // '24589519': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/osmed',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2254/osmanli-medeniyeti-arastirmalari-dergisi',
  // },
  // '25288911': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ejer',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/361/eurasian-journal-of-educational-research',
  // },
  // '25289691': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/trkjnat',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/968/trakya-university-journal-of-natural-sciences',
  // },
  // '25289861': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/cuid',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/989/cumhuriyet-ilahiyat-dergisi',
  // },
  // '25364421': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ojomus',
  // },
  // '25479679': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iuydta',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1436/yakin-donem-turkiye-arastirmalari',
  // },
  // '25480960': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ijeg',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1833/international-journal-of-engineering-and-geosciences',
  // },
  // '25481207': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/zfdergi',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/177/ege-universitesi-ziraat-fakultesi-dergisi',
  // },
  // '25646524': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/jfpanu',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/10/ankara-universitesi-eczacilik-fakultesi-dergisi',
  // },
  // '25646753': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/jmd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/222/jeoloji-muhendisligi-dergisi',
  // },
  // '25647024': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/madencilik',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/914/bilimsel-madencilik-dergisi',
  // },
  // '25647261': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/real',
  // },
  // '25870939': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/dad',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/358/dilbilim-arastirmalari-dergisi',
  // },
  // '25870963': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ijastech',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1877/international-journal-of-automotive-science-and-technology',
  // },
  // '25871013': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/twmsjaem',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1052/twms-turkic-world-mathematical-society-journal-of-applied-and-engineering-mathematics',
  // },
  // '25871366': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tuje',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1932/turkish-journal-of-engineering',
  // },
  // '25871862': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/fiad',
  // },
  // '25872613': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/madencilik',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/914/bilimsel-madencilik-dergisi',
  // },
  // '25872648': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/atnaa',
  // },
  // '26022052': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/jes',
  // },
  // '26022117': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iulitera',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2361/litera-dil-edebiyat-ve-kultur-arastirmalari-dergisi-online',
  // },
  // '26023075': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tekstilvekonfeksiyon',
  // },
  // '26023199': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/epstem',
  // },
  // '26024837': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/trent',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2038/the-turkish-journal-of-ear-nose-and-throat',
  // },
  // '26185652': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/musicologist',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2095/musicologist-an-international-journal-of-music-studies',
  // },
  // '26186144': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iufsjb',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2218/european-journal-of-biology',
  // },
  // '26199505': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iutarih',
  // },
  // '26199653': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ujma',
  // },
  // '26199890': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iuaded',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/991/alman-dili-ve-edebiyati-dergisi-studien-zur-deutschen-sprache-und-literatur',
  // },
  // '26306158': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/eor',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2215/european-oral-research-online',
  // },
  // '26306344': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/jrespharm',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2309/journal-of-research-in-pharmacy-online',
  // },
  // '26367556': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/rna',
  // },
  // '26368129': {
  //   DergiPark: 'http://saucis.sakarya.edu.tr/en/',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2319/sakarya-university-journal-of-computer-and-information-sciences-online',
  // },
  // '26368498': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ert',
  // },
  // '26459094': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ijdshs',
  // },
  // '26512823': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/eor',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2215/european-oral-research-online',
  // },
  // '26512939': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/cma',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2569/constructive-mathematical-analysis-online',
  // },
  // '26513188': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iuturkiyat',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/788/turkiyat-mecmuasi',
  // },
  // '26514451': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tjpr',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2249/turk-fizyoterapi-ve-rehabilitasyon-dergisi-online',
  // },
  // '26514648': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/fabadeczacilik',
  // },
  // '26515059': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/gephyra',
  // },
  // '26515083': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/darulfunun',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2132/darulfunun-ilahiyat',
  // },
  // '26515113': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/belleten',
  // },
  // '26674432': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/juhis',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/3448/journal-of-universal-history-studies-online',
  // },
  // '26675846': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/experimed',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2221/experimed',
  // },
  // '26678225': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ktppdergisi',
  // },
  // '26872110': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/esbder',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2610/ebelik-ve-saglik-bilimleri-dergisi',
  // },
  // '26872978': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/yerbilimleri',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/327/yerbilimleri',
  // },
  // '26873761': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/biotechstudies',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2683/biotech-studies',
  // },
  // '26874539': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/chaos',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2592/chaos-theory-and-applications',
  // },
  // '26874636': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/teddergi',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1427/tiyatro-elestirmenligi-ve-dramaturji-bolumu-dergisi',
  // },
  // '26874997': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tuzal',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2705/turkiye-uzaktan-algilama-dergisi-online',
  // },
  // '26875012': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/yillik',
  // },
  // '26875594': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/uluaricilik',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1125/uludag-aricilik-dergisi',
  // },
  // '26875691': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/yillik',
  // },
  // '27176940': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iusty',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/925/sanat-tarihi-yilligi',
  // },
  // '27176967': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iuislamtd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2710/islam-tetkikleri-dergisi',
  // },
  // '27575233': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/biotechstudies',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2683/biotech-studies',
  // },
  // '27576949': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/hid',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2943/hitit-ilahiyat-dergisi',
  // },
  // '27579026': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/allazimuth',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1042/all-azimuth-a-journal-of-foreign-policy-and-peace',
  // },
  // '27579395': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/kadim',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/3280/kadim',
  // },
  // '27579476': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/kadim',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/3280/kadim',
  // },
  // '27916057': {
  //   DergiPark: 'https://dergipark.org.tr/tr/pub/fe',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/699/folkloredebiyat',
  // },
  // '27916472': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ttkbelleten',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/489/belleten',
  // },
  // '27917657': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/milliegitim',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/522/milli-egitim',
  // },
  // '27918564': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/mmnsa',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/3595/mathematical-modelling-and-numerical-simulation-with-applications',
  // },
  // '27920178': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ymd',
  // },
  // '27920232': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/jmv',
  // },
  // '28222555': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/currresdentsci',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/3699/current-research-in-dental-sciences-online',
  // },
  // '28222865': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/sanatyorum',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/3774/art-and-interpretation-online',
  // },
  // '28222903': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/isad',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/667/islam-arastirmalari-dergisi',
  // },
  // '28222954': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/jnursology',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/3780/journal-of-nursology-online',
  // },
  // '28223527': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/rses',
  // },
  // '28223608': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/vetsci',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/3801/veterinary-sciences-and-practices-online',
  // },
  // '28226348': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/bilig',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/425/bilig-turk-dunyasi-sosyal-bilimler-dergisi',
  // },
  // '28226836': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tjce',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/4050/turkish-journal-of-civil-engineering',
  // },
  // '30235596': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tarekoder',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/436/tarim-ekonomisi-dergisi',
  // },
  // '2618639X': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/actavet',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2216/acta-veterinaria-eurasia',
  // },
  // '2619905X': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/actavet',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2216/acta-veterinaria-eurasia',
  // },
  // '2148015X': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/akademik-gida',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1036/akademik-gida',
  // },
  // '05699746': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iuanadolu',
  // },
  // '2667629X': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iuanadolu',
  // },
  // '26874113, 05789745': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iuafdi',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/722/annales-de-la-faculte-de-droit-d-istanbul',
  // },
  // '2602473X': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ase',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2048/aquatic-sciences-and-engineering',
  // },
  // '00414255': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ttkbelleten',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/489/belleten',
  // },
  // '04063597': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/bitkorb',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/165/bitki-koruma-bulteni',
  // },
  // '2528987X': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/cuid',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/989/cumhuriyet-ilahiyat-dergisi',
  // },
  // '1307671X': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/dtfd',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/1340/duzce-tip-fakultesi-dergisi',
  // },
  // '1302597X': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/ejer',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/361/eurasian-journal-of-educational-research',
  // },
  // '2651477X': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/hujms',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/281/hacettepe-journal-of-mathematics-and-statistics',
  // },
  // '1309100X': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/intdental',
  // },
  // '2458973X': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/jscmt',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2848/journal-of-sustainable-construction-materials-and-technologies-online',
  // },
  // '00264563': {
  //   DergiPark: 'https://dergipark.org.tr/tr/pub/bulletinofmre',
  // },
  // '05794080': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/iusty',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/925/sanat-tarihi-yilligi',
  // },
  // '2687301X': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tdad',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2541/turk-deprem-arastirma-dergisi-online',
  // },
  // '05645050': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/belleten',
  // },
  // '2651446X': {
  //   DergiPark: 'https://dergipark.org.tr/en/pub/tjpr',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/2249/turk-fizyoterapi-ve-rehabilitasyon-dergisi-online',
  // },
  // '3023476X': {
  //   DergiPark: 'https://dergipark.org.tr/tr/pub/turkbilig',
  //   TRDizin: 'https://search.trdizin.gov.tr/en/dergi/detay/390/turkbilig',
  // },

}

export function getJournalSpotlight(issn: string): JournalSpotlight | undefined {
  return data[issn]
}
