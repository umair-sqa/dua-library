export type ContextualDua = {
  id: string;
  title: string;
  guide: "salah" | "janazah";
  step: string;
  arabic: string;
  transliteration: string;
  english: string;
  urdu: string;
  source: string;
  sourceUrl: string;
  note?: string;
};

export const contextualDuas: ContextualDua[] = [
  {
    id: "salah-takbir",
    title: "Opening takbir",
    guide: "salah",
    step: "Beginning the prayer",
    arabic: "اللَّهُ أَكْبَرُ",
    transliteration: "Allahu akbar",
    english: "Allah is the Greatest.",
    urdu: "اللہ سب سے بڑا ہے۔",
    source: "Sahih al-Bukhari 789",
    sourceUrl: "https://sunnah.com/bukhari:789"
  },
  {
    id: "salah-ruku",
    title: "Glorification in ruku",
    guide: "salah",
    step: "While bowing",
    arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
    transliteration: "Subhana Rabbiyal-'Azim",
    english: "Glory be to my Lord, the Magnificent.",
    urdu: "پاک ہے میرا رب، عظمت والا۔",
    source: "Sahih Muslim 772",
    sourceUrl: "https://sunnah.com/muslim:772"
  },
  {
    id: "salah-rising",
    title: "Rising from ruku",
    guide: "salah",
    step: "When rising from bowing",
    arabic: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ",
    transliteration: "Sami' Allahu liman hamidah",
    english: "Allah hears the one who praises Him.",
    urdu: "اللہ اس کی سنتا ہے جو اس کی حمد بیان کرتا ہے۔",
    source: "Sahih al-Bukhari 795",
    sourceUrl: "https://sunnah.com/bukhari:795"
  },
  {
    id: "salah-standing-after-ruku",
    title: "Praise after rising",
    guide: "salah",
    step: "Standing upright after ruku",
    arabic: "رَبَّنَا وَلَكَ الْحَمْدُ",
    transliteration: "Rabbana wa lakal-hamd",
    english: "Our Lord, and to You belongs all praise.",
    urdu: "اے ہمارے رب! تمام تعریف تیرے ہی لیے ہے۔",
    source: "Sahih al-Bukhari 795",
    sourceUrl: "https://sunnah.com/bukhari:795"
  },
  {
    id: "salah-sujud",
    title: "Glorification in sujud",
    guide: "salah",
    step: "While prostrating",
    arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
    transliteration: "Subhana Rabbiyal-A'la",
    english: "Glory be to my Lord, the Most High.",
    urdu: "پاک ہے میرا رب، سب سے بلند۔",
    source: "Sahih Muslim 772",
    sourceUrl: "https://sunnah.com/muslim:772"
  },
  {
    id: "salah-tashahhud-opening",
    title: "Tashahhud",
    guide: "salah",
    step: "Sitting in prayer",
    arabic: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
    transliteration: "At-tahiyyatu lillahi was-salawatu wat-tayyibat. As-salamu 'alayka ayyuhan-nabiyyu wa rahmatullahi wa barakatuh. As-salamu 'alayna wa 'ala 'ibadillahis-salihin. Ash-hadu an la ilaha illallah wa ash-hadu anna Muhammadan 'abduhu wa rasuluh.",
    english: "All greetings, prayers and good things are for Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and the righteous servants of Allah. I bear witness that there is no deity except Allah, and I bear witness that Muhammad is His servant and Messenger.",
    urdu: "تمام قولی، فعلی اور مالی عبادتیں اللہ ہی کے لیے ہیں۔ اے نبی! آپ پر سلام ہو اور اللہ کی رحمت اور اس کی برکتیں ہوں۔ ہم پر اور اللہ کے نیک بندوں پر سلام ہو۔ میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، اور گواہی دیتا ہوں کہ محمد ﷺ اللہ کے بندے اور رسول ہیں۔",
    source: "Sahih al-Bukhari 831",
    sourceUrl: "https://sunnah.com/bukhari:831",
    note: "Tashahhud has authentic narrated wordings. This is one established wording; follow the wording taught by your prayer teacher."
  },

  {
    id: "salah-between-sujood",
    title: "Supplication between the two prostrations",
    guide: "salah",
    step: "Sitting between the two sujood",
    arabic: "رَبِّ اغْفِرْ لِي رَبِّ اغْفِرْ لِي",
    transliteration: "Rabbighfir li, Rabbighfir li.",
    english: "My Lord, forgive me. My Lord, forgive me.",
    urdu: "اے میرے رب! میری مغفرت فرما، اے میرے رب! میری مغفرت فرما۔",
    source: "Sunan Abi Dawud 874 — Sahih (Al-Albani)",
    sourceUrl: "https://sunnah.com/abudawud:874",
    note: "This wording is reported in the description of the Prophet's night prayer. Other authentic wordings are also narrated for the sitting between the two prostrations."
  },
  {
    id: "salah-salawat-ibrahimiyyah",
    title: "Salawat upon the Prophet",
    guide: "salah",
    step: "After tashahhud",
    arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
    transliteration: "Allahumma salli 'ala Muhammadin wa 'ala ali Muhammad, kama sallayta 'ala Ibrahima wa 'ala ali Ibrahim, innaka Hamidun Majid. Allahumma barik 'ala Muhammadin wa 'ala ali Muhammad, kama barakta 'ala Ibrahima wa 'ala ali Ibrahim, innaka Hamidun Majid.",
    english: "O Allah, send Your mercy upon Muhammad and the family of Muhammad as You sent Your mercy upon Ibrahim and the family of Ibrahim. You are Praiseworthy and Glorious. O Allah, bless Muhammad and the family of Muhammad as You blessed Ibrahim and the family of Ibrahim. You are Praiseworthy and Glorious.",
    urdu: "اے اللہ! محمد ﷺ اور آلِ محمد پر رحمت نازل فرما، جیسے تو نے ابراہیم اور آلِ ابراہیم پر رحمت نازل فرمائی۔ بے شک تو تعریف کے لائق، بزرگی والا ہے۔ اے اللہ! محمد ﷺ اور آلِ محمد پر برکت نازل فرما، جیسے تو نے ابراہیم اور آلِ ابراہیم پر برکت نازل فرمائی۔ بے شک تو تعریف کے لائق، بزرگی والا ہے۔",
    source: "Sahih al-Bukhari 3370",
    sourceUrl: "https://sunnah.com/bukhari:3370"
  },
  {
    id: "salah-seeking-refuge-before-salam",
    title: "Seeking refuge before the final salam",
    guide: "salah",
    step: "After the final tashahhud and before salam",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَمِنْ عَذَابِ النَّارِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ",
    transliteration: "Allahumma inni a'udhu bika min 'adhabil-qabr, wa min 'adhabin-nar, wa min fitnatil-mahya wal-mamat, wa min fitnatil-masihid-dajjal.",
    english: "O Allah, I seek refuge in You from the punishment of the grave, the punishment of the Fire, the trials of life and death, and the trial of the False Messiah.",
    urdu: "اے اللہ! میں قبر کے عذاب، آگ کے عذاب، زندگی اور موت کے فتنے، اور مسیح دجال کے فتنے سے تیری پناہ مانگتا ہوں۔",
    source: "Sahih al-Bukhari 1377",
    sourceUrl: "https://sunnah.com/bukhari:1377",
    note: "The narration establishes this as a supplication of the Prophet ﷺ. Its placement in the final sitting is supported by the prayer narrations; consult a teacher regarding the details of your school."
  },
  {
    id: "janazah-deceased",
    title: "Supplication for the deceased",
    guide: "janazah",
    step: "After the third takbir",
    arabic: "اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ وَأَكْرِمْ نُزُلَهُ وَوَسِّعْ مُدْخَلَهُ وَاغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ وَنَقِّهِ مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ وَأَبْدِلْهُ دَارًا خَيْرًا مِنْ دَارِهِ وَأَهْلًا خَيْرًا مِنْ أَهْلِهِ وَزَوْجًا خَيْرًا مِنْ زَوْجِهِ وَأَدْخِلْهُ الْجَنَّةَ وَأَعِذْهُ مِنْ عَذَابِ الْقَبْرِ وَعَذَابِ النَّارِ",
    transliteration: "Allahummaghfir lahu warhamhu wa 'afihi wa'fu 'anhu, wa akrim nuzulahu wa wassi' mudkhalahu, waghsilhu bil-ma'i wath-thalji wal-barad, wa naqqihi minal-khataya kama naqqaytath-thawbal-abyada minad-danas, wa abdilhu daran khayran min darihi wa ahlan khayran min ahlihi wa zawjan khayran min zawjihi, wa adkhilhul-jannata wa a'idhhu min 'adhabil-qabr wa 'adhabin-nar.",
    english: "O Allah, forgive him, have mercy on him, grant him well-being and pardon him. Honour his reception and make his entrance spacious. Wash him with water, snow and hail, and cleanse him of sins as a white garment is cleansed of dirt. Give him a home better than his home, a family better than his family, and a spouse better than his spouse. Admit him to Paradise and protect him from the punishment of the grave and the punishment of the Fire.",
    urdu: "اے اللہ! اس کی مغفرت فرما، اس پر رحم فرما، اسے عافیت عطا فرما اور اسے معاف فرما۔ اس کی مہمانی عزت والی فرما اور اس کی قبر کو کشادہ فرما۔ اسے پانی، برف اور اولوں سے دھو دے، اور اسے گناہوں سے ایسے پاک فرما جیسے سفید کپڑا میل سے پاک کیا جاتا ہے۔ اسے اس کے گھر سے بہتر گھر، اس کے خاندان سے بہتر خاندان اور اس کے شریکِ حیات سے بہتر شریکِ حیات عطا فرما۔ اسے جنت میں داخل فرما اور قبر اور آگ کے عذاب سے محفوظ رکھ۔",
    source: "Sahih Muslim 963a–b",
    sourceUrl: "https://sunnah.com/muslim:963a",
    note: "Full supplication reported from the Prophet ﷺ in Salat al-Janazah. The Urdu meaning is an editorial translation and requires qualified review before being treated as an approved published translation. Adjust pronouns for a deceased woman."

  }
];
