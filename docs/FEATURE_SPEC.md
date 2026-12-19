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
- Learning
  - Namaz ka Tareeqa
  - Namaz Janaza
  - Wudu and Ghusl
- Daily Worship
  - Daily Duas
  - 99 Names of Allah
  - Tasbih Counter
  - Prayer Tracker
- Islamic Calendar
- Islamic Tools
  - Prayer Times
  - Qibla Finder
  - Zakat and Fitra calculators
- Hadith of the Day

## 3. Home dashboard

Users can choose which widgets appear:
- Prayer times
- Today's prayer progress
- Daily dua
- Hadith of the day
- Current Hijri date and upcoming Islamic dates

The dashboard should link to the detailed Prayer Tracker and calendar views. Widget preferences should eventually persist across sessions and devices when accounts are introduced.

## 4. Prayer Tracker — approved scope

### 4.1 Scope decision

Track both:
1. The five obligatory (Fard) daily prayers: Fajr, Dhuhr, Asr, Maghrib, and Isha.
2. Sunnah prayers and Witr.

Nafl prayers are outside the initial approved scope. They may be considered as a later optional extension.

### 4.2 Recording method

**Manual recording only.** The user explicitly marks each prayer or prayer component. Prayer-time notifications, automatic completion, and inferred completion are not part of the initial scope.

A prayer's arrival time must never automatically mark it as prayed. A reminder, if added in a later phase, must not change a record without user confirmation.

### 4.3 Daily tracker view

For the selected local date, show the five daily prayer groups in chronological order:
- Fajr
- Dhuhr
- Asr
- Maghrib
- Isha

Each group must show its relevant prayer components, with Fard, Sunnah and Witr clearly distinguished. Witr belongs to the Isha/night prayer group but must have its own independently markable record.

For each applicable component, allow the user to record a status:
- Not recorded (default)
- Prayed
- Missed
- Qada / made up (where applicable)

The user must be able to edit or correct a previously entered status. Store the date and the user's local timezone so records are associated with the intended local day.

Do not infer that an unrecorded prayer was missed. Display it as **Not recorded** until the user chooses a status.

### 4.4 Sunnah detail and fiqh configuration

The product must not hardcode a single universal Sunnah rak'ah pattern. Sunnah classifications and rak'ah details can vary by school of fiqh and by prayer.

The first implementation should support separately labelled Fard, Sunnah and Witr entries, while the exact Sunnah subcategories and rak'ah presets remain configurable. Before publishing detailed rak'ah counts or labels, confirm the selected fiqh preset and have the content reviewed by a qualified scholar.

Potential future configuration:
- Madhhab / fiqh reference
- Sunnah Mu'akkadah
- Sunnah Ghayr Mu'akkadah
- Witr method and rak'ah configuration

Do not treat differences between recognised schools as errors.

### 4.5 Monthly prayer calendar

Provide a month view connected to the daily tracker.

Each date should have an aggregate visual indicator:
- All tracked components marked prayed
- Some components prayed and some missed / not recorded
- No records entered

The legend and accessible text must explain what each indicator means. Do not colour a date as a failure solely because no record exists.

Selecting a date opens that day's detailed record, where the user can inspect and edit each Fard, Sunnah and Witr entry.

The calendar should support navigation between months and should be reachable from both Prayer Tracker and the Islamic Calendar. The Hijri date should be displayed alongside the Gregorian date when available.

### 4.6 Progress and summaries

Show useful summaries without shaming language:
- Daily completion by prayer component
- Weekly and monthly totals
- Fard and Sunnah progress shown separately
- Witr progress shown separately
- Number of entries not yet recorded

Progress calculations must use only explicit user records. Not recorded is not equivalent to missed.

### 4.7 Data and privacy requirements

For each record, store at minimum:
- User identifier (once accounts exist; local anonymous identifier before then)
- Local prayer date
- Prayer group (Fajr, Dhuhr, Asr, Maghrib, Isha)
- Component type (Fard, Sunnah, Witr)
- Optional Sunnah subtype / rak'ah preset when configured
- Status
- Created and updated timestamps
- Timezone identifier

Prayer records are private personal information. They must not be publicly visible or shared by default. Provide an explicit delete/edit path. If accounts and cloud sync are added, enforce user-level access controls and secure storage.

### 4.8 Acceptance criteria

1. A user can open today's tracker and see Fajr, Dhuhr, Asr, Maghrib and Isha.
2. Fard, Sunnah and Witr are visibly differentiated.
3. A user can manually mark an applicable component as Prayed, Missed or Qada; the initial state is Not recorded.
4. A user can edit a previously recorded status.
5. Witr can be recorded independently from the other Isha components.
6. The monthly calendar reflects the saved daily records.
7. Selecting a calendar date opens its exact prayer records.
8. A day with no records is shown as No records / Not recorded, not as missed.
9. Weekly and monthly summaries count only explicit records and show Fard, Sunnah and Witr separately.
10. Prayer-time arrival does not automatically alter tracker status.
11. Records remain associated with the correct local date and timezone.
12. The UI explains that the tracker is a personal record and does not determine the validity or acceptance of a prayer.

## 5. Prayer Times

- Show Fajr, sunrise, Dhuhr, Asr, Maghrib and Isha.
- Sunrise must be clearly labelled as a solar event, not a salah.
- Allow location and calculation method selection.
- Display calculated clock times with the calculation method and location.
- Explain the hadith-based beginning and ending markers separately from calculated clock times.
- Explain that local mosque timetables and moon / solar calculation conventions may differ.
- Do not present API-generated times as times stated verbatim in hadith.

## 6. Daily Duas

- Arabic, transliteration and translation controls.
- Search and category filtering.
- Save and memorise actions.
- Copy action.
- Each entry must include a traceable Qur'an or hadith source.
- Verify Arabic text, translation, hadith numbering and grading before publication.
- Do not label a narration authentic unless its grading is verified.

## 7. Namaz ka Tareeqa

- Step-by-step prayer education.
- Separate Fard, Sunnah and Witr explanations.
- Rak'ah-by-rak'ah breakdown.
- Arabic recitations, transliteration and translation.
- Evidence references.
- Clearly identify the selected fiqh method and disclose recognised differences.
- Obtain qualified scholarly review before treating the guide as authoritative.

## 8. Namaz Janaza

- Step-by-step method.
- Takbir-by-takbir explanation.
- Supplications in Arabic, transliteration and translation.
- Adult and child supplication variants where verified.
- Source references and notes on recognised differences.
- Qualified review before publication.

## 9. Islamic / Hijri Calendar

- Gregorian and Hijri date display.
- Twelve Hijri months.
- Islamic observances and date information.
- Clear notice that calculated Hijri dates may differ from local moon-sighting decisions.
- Entry points to the monthly Prayer Tracker calendar without conflating the two calendars' purposes.

## 10. Hadith of the Day

- Daily selected narration.
- Arabic where verified, translation and source.
- Link to the full narration and context.
- Verified grading where applicable.
- Content rotation must not imply that a narration is authentic without evidence.

## 11. Current implementation versus planned work

The initial application contains a dashboard, a small starter dua collection, introductory Salah and Janazah guides, AlAdhan prayer-time and Hijri-date lookups, and basic page navigation.

The Prayer Tracker described in Section 4 is an approved feature specification, **not yet implemented**. Persistent user accounts, cloud-synced preferences, reminders, a complete dua library, detailed madhhab-specific prayer content, and a full event calendar remain future work.

## 12. Content governance

Religious content must be reviewed before publication. Each content item should retain:
- Original source and stable link
- Reference number / ayah
- Translation attribution or translation review status
- Hadith grading and grading source when relevant
- Fiqh school / scope label where applicable
- Review status and reviewer
- Last verified date

The website should present differences respectfully and avoid issuing unsourced rulings.
