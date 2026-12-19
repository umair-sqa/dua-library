# Salah & Sunnah — dua-library

Responsive Islamic learning website built with Next.js 15 and React 19.

## Features
- Customizable dashboard widgets: prayer times, daily dua, daily hadith, Hijri date.
- Daily duas with Arabic, transliteration, translation, sources, search, categories, save/copy/memorise controls.
- Step-by-step introductory salah guide.
- Janazah method with four takbirs, supplications, and references.
- Location-aware prayer times (AlAdhan API), with hadith evidence for the boundaries.
- Hijri date and 12-month calendar overview.

## Local development
```bash
npm install
npm run dev
```

## Content integrity
Prayer times are calculated estimates and can differ from local mosque timetables. Hadith describe astronomical markers, not a universal clock-time algorithm. Salah and Janazah have recognised differences among schools of fiqh; these introductory guides are not a substitute for qualified instruction. Hijri dates may differ with local moon sighting. The dua collection is a starter library, not exhaustive; verify text, translation, grading, and references before expanding it.

## External services
- Prayer timings: https://aladhan.com/prayer-times-api
- Hijri date: https://aladhan.com/islamic-calendar-api
- Hadith references: Sunnah.com
