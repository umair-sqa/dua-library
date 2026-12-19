# Salah & Sunnah — Website Feature Specification

## 1. Product purpose

Salah & Sunnah is an Islamic learning and daily worship companion. It brings together prayer education, daily duas, hadith references, prayer times, the Hijri calendar, and personal worship tracking.

The product must distinguish:
- Qur'an and hadith text from translations and editorial explanations.
- Hadith-described prayer-time boundaries from calculated clock times.
- Common practice from madhhab-specific rulings.
- A user's personal prayer record from any judgement about whether a prayer was valid or accepted.

## 2. Primary navigation

- Home / Dashboard
- Learning: Namaz ka Tareeqa, Namaz Janaza, Wudu and Ghusl
- Daily Worship: Daily Duas, 99 Names of Allah, Tasbih Counter, Prayer Tracker
- Islamic Calendar
- Islamic Tools: Prayer Times, Qibla Finder, Zakat and Fitra calculators
- Hadith of the Day

## 3. Home dashboard

Users can choose which widgets appear: prayer times, today's prayer progress, daily dua, hadith of the day, current Hijri date and upcoming Islamic dates. Dashboard links to the detailed Prayer Tracker and calendar views. Preferences should eventually persist across sessions and devices when accounts are introduced.

## 4. Prayer Tracker — approved scope

### 4.1 Scope decision
Track both the five obligatory (Fard) daily prayers (Fajr, Dhuhr, Asr, Maghrib, Isha) and Sunnah prayers and Witr. Nafl prayers are outside the initial approved scope.

### 4.2 Recording method
**Manual recording only.** The user explicitly marks each prayer or prayer component. Prayer-time notifications, automatic completion, and inferred completion are not part of the initial scope. Prayer arrival must never automatically mark a prayer as prayed.

### 4.3 Daily tracker view
Show the five prayer groups in chronological order. Each group distinguishes Fard, Sunnah and Witr; Witr belongs to the Isha/night group but has its own independently markable record.

Statuses: Not recorded (default), Prayed, Missed, Qada / made up (where applicable). Users can edit or correct a status. Store the local prayer date and timezone. Never infer that an unrecorded prayer was missed.

### 4.4 Sunnah detail and fiqh configuration
Do not hardcode one universal Sunnah rak'ah pattern. Sunnah classifications and rak'ah details vary by school and prayer. Initially support separately labelled Fard, Sunnah and Witr entries; keep Sunnah subcategories and rak'ah presets configurable. Before publishing detailed counts or labels, confirm the selected fiqh preset and obtain qualified scholarly review. Potential configuration: madhhab, Sunnah Mu'akkadah, Sunnah Ghayr Mu'akkadah, Witr method and rak'ah configuration. Do not treat recognised differences as errors.

### 4.5 Monthly prayer calendar
Provide a month view connected to the daily tracker. Each date indicates all tracked components prayed, partial records, or no records. Explain indicators accessibly; never colour a date as failure solely because no record exists. Selecting a date opens its detailed editable records. Calendar is reachable from both Prayer Tracker and Islamic Calendar; show Hijri date alongside Gregorian date when available.

### 4.6 Progress and summaries
Show daily completion, weekly and monthly totals, Fard and Sunnah separately, Witr separately, and number of entries not recorded. Use only explicit records; Not recorded is not Missed.

### 4.7 Data and privacy
Store user identifier (once accounts exist; local anonymous identifier before then), local prayer date, prayer group, component type, optional Sunnah subtype/rak'ah preset, status, timestamps and timezone. Records are private personal information and must not be public by default. Provide edit/delete. Cloud sync requires user-level access controls and secure storage.

### 4.8 Acceptance criteria
1. Today's tracker shows all five prayers.
2. Fard, Sunnah and Witr are visibly differentiated.
3. Applicable components can be manually marked Prayed, Missed or Qada; default is Not recorded.
4. Previously recorded status can be edited.
5. Witr is independently recorded.
6. Monthly calendar reflects saved records.
7. Selecting a date opens that date's records.
8. No records is not shown as missed.
9. Summaries count explicit records and separate Fard, Sunnah and Witr.
10. Prayer-time arrival does not alter status.
11. Records use correct local date/timezone.
12. UI explains this is a personal record, not a judgement on validity or acceptance.

## 5. Prayer Times

Show Fajr, sunrise, Dhuhr, Asr, Maghrib and Isha. Sunrise is a solar event, not a salah. Allow location and calculation method selection. Display calculated times with method and location. Explain hadith-based boundaries separately from clock times; local timetables and calculation conventions may differ. Do not present API times as verbatim hadith timings.

## 6. Daily Duas — expanded collection requirement

### 6.1 Collection scope
The current 11-item starter list is insufficient. Build a searchable, categorised collection based on the chapter/topic index of **Hisnul Muslim / Fortress of the Muslim** referenced by the user: https://ahadith.co.uk/fortressofthemuslim.php

The referenced index exposes 129 topic/chapter headings, spanning daily life, worship, prayer, morning/evening adhkar, sleep, hardship, illness, death and Janazah, weather, food, travel, Hajj/Umrah, social etiquette, protection, repentance and dhikr. Treat the 129 headings as a coverage checklist, not as a claim that there are exactly 129 individual duas: some chapters contain multiple supplications.

Priority categories:
- Waking, sleeping and night-time
- Dressing and personal routine
- Toilet and purification / Wudu
- Leaving and entering home
- Mosque and Adhan
- Salah recitations and post-salah adhkar
- Morning and evening adhkar
- Witr and Qunoot
- Anxiety, distress, fear, debt and repentance
- Illness, death, Janazah, condolences and graves
- Weather, rain and natural events
- Fasting, food and meals
- Family, marriage and social interactions
- Home, market, transport and travel
- Hajj, Umrah and sacred places
- General dhikr, praise, salawat and protection

Include the relevant Janazah supplications in both the Daily Duas collection and the Namaz Janaza learning section, using a shared canonical content record to prevent divergent copies.

### 6.2 Arabic script and typography — Indo-Pak format
**Required and exclusive presentation: Indo-Pak Arabic script.** All Arabic dua text published in the library must use verified Indo-Pak orthography, matching the style commonly used in South Asian (Pakistan/India) printed Islamic books and Qur'an editions. Uthmani is not an alternative display mode in this product scope.

Requirements:
- Use a suitable, properly licensed Indo-Pak Arabic font with full Arabic glyph coverage and shaping. Evaluate a Naskh/Nastaliq-compatible Arabic font; do not assume ordinary browser Arabic fallback will match Indo-Pak print.
- Preserve original Arabic text, harakat/diacritics, hamza, madd, shaddah, sukun, punctuation and waqf marks where supplied by the verified source.
- Use correct right-to-left direction, Arabic language tagging, suitable line height and responsive sizing.
- Do not rewrite, simplify, or alter the Arabic wording merely to fit a font.
- Provide a font fallback and test on Android, iOS, Windows and desktop browsers.
- Keep the Arabic source text separate from font/rendering choices. Font changes must not mutate content.
- If a source only provides Uthmani or another orthographic form, do not publish that text as the library's Arabic entry. Obtain and verify an accurate Indo-Pak transcription against the source before publication. Do not silently convert or relabel orthography.

### 6.3 Dua entry fields
Each supplication should have:
- Stable ID and chapter/topic number where applicable
- Arabic original in the verified source orthography
- Script/orthography label: Indo-Pak (required)
- Transliteration (toggleable)
- English meaning (required, toggleable)
- Urdu meaning (required, toggleable)
- Urdu/Roman Urdu search aliases where useful
- Repetition count or timing instruction when stated by source
- Source book, hadith collection, reference number and stable link
- Hadith grading and grading source where verified
- Context / usage note where supported
- Editorial review state and last verification date

Do not invent missing wording, reference numbers, grades or repetition counts. Preserve multiple authentic variants as separate linked variants rather than merging them into a composite text.

### 6.4 Dua library interactions
- Search across title, Arabic, transliteration, English and Urdu.
- Filter by topic and time/context.
- Save favourites and mark memorised.
- Copy/share text with source attribution.
- Toggle Arabic, transliteration, English and Urdu.
- Adjustable Arabic font size.
- Audio recitation is deferred to a later phase and is not part of the current implementation scope. When introduced, use verified reciters and ensure the recording matches the exact published Indo-Pak Arabic text.
- Daily dua widget should rotate from the reviewed library and link to the full entry.

### 6.5 Source and rights governance
Use the linked Ahadith.co.uk index as a topic coverage reference, not as blanket permission to copy its complete editorial content. Verify each Arabic text and reference against the cited primary hadith/Qur'an source or a trusted edition. Record source attribution and licensing/permission status for translations, transliterations, audio and any copyrighted edition-specific material. Do not scrape or republish a complete book's protected translation without confirming rights. Qualified review is required for religious content.

### 6.6 Acceptance criteria
1. The library grows beyond the 11 starter entries and is organised against the 129-topic index.
2. Each topic can contain multiple dua entries.
3. Every published Arabic dua uses verified Indo-Pak orthography; Uthmani is not offered as an alternative display mode.
4. RTL layout and diacritics render correctly on mobile and desktop.
5. Every published entry has a traceable source or is clearly marked as awaiting verification and withheld from public display.
6. English and Urdu meanings are available for every published entry; users can toggle each independently.
7. Search and category filters cover the supported languages and fields.
8. User can toggle transliteration and both translations independently.
9. Audio recitation is excluded from the current phase and documented as a later enhancement.
10. Favourites and memorisation actions remain distinct.
11. Janazah and Salah dua entries reuse canonical records.
12. Repetition counts and variants are shown only when supported by the source.
13. Content is reviewed before publication.

## 7. Namaz ka Tareeqa

Step-by-step prayer education; separate Fard, Sunnah and Witr explanations; rak'ah-by-rak'ah breakdown; verified Indo-Pak Arabic recitations, transliteration, and both English and Urdu translations; evidence references; clearly identify selected fiqh method and recognised differences; qualified scholarly review before authoritative presentation.

## 8. Namaz Janaza

Step-by-step method, takbir-by-takbir explanation, Arabic supplications in verified Indo-Pak presentation, transliteration, and both English and Urdu translations, adult and child variants where verified, source references and notes on recognised differences. Qualified review before publication.

## 9. Islamic / Hijri Calendar

Gregorian and Hijri date display, twelve Hijri months, Islamic observances and date information, notice that calculated Hijri dates may differ from local moon-sighting decisions, and entry points to the monthly Prayer Tracker calendar without conflating the calendars' purposes.

## 10. Hadith of the Day

Daily selected narration, Arabic where verified, translation and source, link to full narration and context, verified grading where applicable. Rotation must not imply authenticity without evidence.

## 11. Additional product opportunities

Recommended later additions: Qibla finder, Wudu and Ghusl guides, 99 Names of Allah, Tasbih/dhikr counter, Zakat calculator, Ramadan planner, fasting tracker, Hajj and Umrah guide, family learning mode, offline access, audio recitation, Urdu translations, and private account-based sync. Prioritise source quality and core prayer/dua coverage before adding many utilities.

## 12. Current implementation versus planned work

The initial application contains a dashboard, a small starter dua collection, introductory Salah and Janazah guides, AlAdhan prayer-time and Hijri-date lookups, and basic page navigation.

The Prayer Tracker in Section 4 and expanded Dua Library in Section 6 are approved specifications, **not yet implemented**. Persistent accounts, cloud-synced preferences, reminders, detailed madhhab-specific prayer content, and full event calendar remain future work.

## 13. Content governance

Religious content must be reviewed before publication. Each item should retain original source and stable link, reference number/ayah, translation attribution/review status, hadith grading and grading source when relevant, fiqh school/scope label where applicable, review status/reviewer and last verified date. Present differences respectfully and avoid unsourced rulings.
