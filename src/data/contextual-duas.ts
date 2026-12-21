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
    id: "janazah-deceased",
    title: "Supplication for the deceased",
    guide: "janazah",
    step: "After the third takbir",
    arabic: "اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ",
    transliteration: "Allahummaghfir lahu warhamhu wa 'afihi wa'fu 'anhu.",
    english: "O Allah, forgive him, have mercy on him, grant him well-being and pardon him.",
    urdu: "اے اللہ! اس کی مغفرت فرما، اس پر رحم فرما، اسے عافیت عطا فرما اور اسے معاف فرما۔",
    source: "Sahih Muslim 963",
    sourceUrl: "https://sunnah.com/muslim:963",
    note: "This is an abbreviated portion of a longer authentic supplication. For a deceased woman, the pronouns are adjusted. The full narration contains additional wording."
  }
];
