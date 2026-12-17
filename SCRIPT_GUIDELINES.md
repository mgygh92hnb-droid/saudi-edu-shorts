# SCRIPT GUIDELINES — storytelling and Saudi Arabic narration

> ✅ = our rule. ⏳ = provisional, replace with measured reference values (ANALYSIS_REPORT.md §Narration).

## 1. One video = one idea ✅
State it in one sentence before writing anything («الفكرة: …»). If it needs "and", it is two videos.
The viewer must be able to repeat the idea to a friend after one watch.

## 2. Structure ⏳ (provisional formula; durations for a 60 s video)
| beat | time | job | example shape |
|---|---|---|---|
| الخطّاف Hook | 0–3 s | a surprising, *true* statement or question — no greeting, no intro | «سيارتك فيها انفجارات… أكثر من ثلاثة آلاف في الدقيقة.» |
| السياق Context | 3–10 s | where we are, what object, one concrete number | |
| التصعيد Build | 10–25 s | 2–4 beats that raise curiosity; each a little bigger | |
| المحور Pivot | ~25 s | the turn: «طيب كيف؟» / «السالفة إن…» | |
| الشرح Mechanism | 25–50 s | the mechanism step by step, each step = one visual; ONE everyday Saudi analogy | |
| الخلاصة Payoff | 50–60 s | consequence, a rule, or a twist that calls back the hook; the video ends on the last word | |
- No "subscribe", no "in this video we will", no outro.
- Never narrate what the viewer already sees; the voice explains *why*, the picture shows *what*.
- To measure from references: hook length, words to the first mechanism, number of beats, pivot words, ending type.

## 3. Saudi Arabic voice ✅
- **اللهجة البيضاء** (white Saudi): natural for Riyadh, Jeddah, Dammam; not MSA news-reading, not heavy local slang.
- Natural markers, lightly: ليش، وش، كذا، الحين، زي، مرّة (very)، ترى، يعني، طيب، عشان، يصير، حق، بس.
- Address: «تخيّل إنك…» (2nd person) or a named everyman (فهد، نورة، أبو سعد). Present tense.
- Sentences ≤ 12 words, one idea each. Short words beat long ones.
- Technical terms: correct Arabic term; if Saudis really use the English word (فيوز، بريك، كمبروسر، رديتر) use it as
  spoken, and show the formal term on screen once when it matters.
- Analogies from Saudi daily life: المكيف، الدلة، قدر الضغط، السيارة في الظهر، الدوّار، المرجيحة، خزان الماء فوق السطح،
  الطريق الدائري، الجوال يسخن، الشاهي الحار. Respectful of religion and culture; no mocking of regions or groups.
- Humour comes from true facts and deadpan delivery, never invented claims.

## 4. Writing for TTS (ElevenLabs) ✅
- The ```narration block in script.md is sent verbatim. Write spoken numbers as words («ثلاثة آلاف» not «3000»).
- Add tashkeel only where the voice gets it wrong (e.g. «حِمْل» vs «حَمَل»); record fixes in script.md §النطق and in LESSONS.md.
- Pace target ⏳ 2.5–2.8 words/s (≈ 150–170 words per 60 s). One deliberate pause (`...`) before the reveal, nowhere else.
- eleven_v3 audio tags in square brackets only when needed ([excited], [whispers]); max 2 per video.

## 5. Accuracy ✅
- Every claim has a row in research.md with a source (standard, textbook, manufacturer, peer-reviewed or official body);
  surprising numbers need two independent sources. Round honestly («تقريباً»).
- Simplify, never falsify: if an analogy breaks somewhere, don't push it past that point.
- Units SI; state conditions (temperature, speed) when a number depends on them.

## 6. Self-review before the client sees it ✅
Hook ≤ 3 s and surprising? One idea? Every sentence illustratable? Would a Saudi say it this way out loud?
Every fact sourced? 45–75 s at target pace? Ending lands on the last word?
