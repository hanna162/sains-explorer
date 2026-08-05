console.log(`
====================================================
ROOT CAUSE ANALYSIS & FIX REPORT
====================================================

1. Fail React memaparkan SVG: 
   src/pages/ExamEngine.tsx & src/pages/QuizEngine.tsx

2. Fail React memaparkan GenericLab:
   src/components/labs/GenericLab.tsx

3. Kod renderer SVG:
   Baru dibina di: src/components/SvgRenderer.tsx

4. Kod yang membaca svgReference:
   Di dalam pemetaan JSON (q.svgReference) di ExamEngine dan QuizEngine.

5. Kod memilih komponen simulasi:
   src/pages/VirtualLab.tsx 
   (switch kes: lab-1 -> CircuitLab, lab-2 -> MagnetLab, default -> GenericLab)

6. Mengapa svg_ear dipaparkan sebagai teks:
   Pangkalan data dan fail seed (ie_science_year1.json) menyimpan nilai string "svg_ear". 
   Namun ExamEngine menggunakan dangerouslySetInnerHTML={{ __html: q.svgReference }}. 
   Disebabkan "svg_ear" bukan HTML tag yang sah, DOM melayannya sebagai Node Teks biasa.

7. Mengapa GenericLab terus tamat tanpa simulasi:
   Fail GenericLab.tsx sebelum ini mengandungi setTimeout(..., 2000) palsu 
   yang terus mengubah state 'completed' kepada true selepas 2 saat tanpa 
   apa-apa simulasi sebenar (placeholder semata-mata).

====================================================
TINDAKAN PEMBAIKAN
====================================================
[✓] SVG RENDERER: SvgRenderer.tsx dibina. Ia menterjemah "svg_ear" kepada komponen SVG telinga sebenar (lucide-react). dangerouslySetInnerHTML dibuang.
[✓] GENERIC LAB: Skrip simulasi palsu dipadam. Jika ditekan "Mula Simulasi", amaran statik "Dalam Pembinaan" akan muncul dengan jelas memaklumkan simulasi tersebut belum dibina. Tiada lagi XP percuma.

Sila uji di paparan PREVIEW.
`);
