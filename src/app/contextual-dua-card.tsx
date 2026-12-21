"use client";

import { useState } from "react";
import { AudioLines, Bookmark, Copy, Pause, Play, ShieldCheck } from "lucide-react";
import type { ContextualDua } from "@/data/contextual-duas";

export function ContextualDuaCard({ dua }: { dua: ContextualDua }) {
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState(false);

  function speak() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (playing) {
      window.speechSynthesis.cancel();
      setPlaying(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(dua.arabic);
    utterance.lang = "ar";
    utterance.rate = 0.82;
    utterance.onend = () => setPlaying(false);
    utterance.onerror = () => setPlaying(false);
    setPlaying(true);
    window.speechSynthesis.speak(utterance);
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(dua.arabic + "\n" + dua.transliteration + "\n" + dua.english + "\n" + dua.urdu + "\n" + dua.source + " — " + dua.sourceUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article className="contextual-dua-card">
      <div className="contextual-dua-heading">
        <div><span className="contextual-dua-step">{dua.step}</span><h3>{dua.title}</h3></div>
        <span className="contextual-dua-badge"><ShieldCheck size={14}/> Referenced</span>
      </div>
      <p className="contextual-dua-arabic" lang="ar" dir="rtl">{dua.arabic}</p>
      <p className="contextual-dua-transliteration">{dua.transliteration}</p>
      <p className="contextual-dua-translation"><b>English</b>{dua.english}</p>
      <p className="contextual-dua-translation contextual-dua-urdu" dir="rtl"><b>اردو</b>{dua.urdu}</p>
      {dua.note && <p className="contextual-dua-note">{dua.note}</p>}
      <div className="contextual-dua-footer">
        <a href={dua.sourceUrl} target="_blank" rel="noreferrer">{dua.source}</a>
        <div>
          <button type="button" onClick={speak} aria-label={playing ? "Stop device voice" : "Listen using device voice"}><AudioLines size={15}/>{playing ? "Stop" : "Listen"}</button>
          <button type="button" onClick={copyText}><Copy size={15}/>{copied ? "Copied" : "Copy"}</button>
        </div>
      </div>
      <p className="contextual-dua-audio-note">{playing ? <><Pause size={12}/> Device text-to-speech is playing; pronunciation depends on the installed Arabic voice.</> : <><Play size={12}/> Listen uses your device's Arabic text-to-speech voice, not a recorded Qur'an or hadith reciter.</>}</p>
    </article>
  );
}
