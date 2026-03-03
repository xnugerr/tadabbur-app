import { useState } from 'react'

// Props explained:
// onAnalyze — function from App.jsx that calls the API
// loading   — boolean, true while API is working
// quickPicks — array of sample ayahs to pre-fill the form
export default function AyahInput({ onAnalyze, loading, quickPicks }) {
  const [ayah, setAyah] = useState('')   // current Arabic text
  const [surah, setSurah] = useState('') // current reference text

  function handleSubmit() {
    if (!ayah.trim() || loading) return  // guard: don't submit if empty
    onAnalyze(ayah.trim(), surah.trim())
  }

  function handleQuickPick(pick) {
    // Fill both fields from a quick pick object
    setAyah(pick.arabic)
    setSurah(pick.ref)
  }

  function handleKeyDown(e) {
    // Let user press Enter in the reference field to submit
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="input-section">
      <div className="input-label">Paste Arabic Ayah</div>

      {/* Arabic textarea — direction:rtl set in CSS so text flows right to left */}
      <textarea
        className="ayah-input"
        placeholder="اكتب الآية هنا..."
        value={ayah}
        onChange={e => setAyah(e.target.value)}
        rows={3}
      />

      {/* Optional surah reference */}
      <input
        className="surah-input"
        placeholder="Reference e.g. Al-Fatiha 1:1 — optional"
        value={surah}
        onChange={e => setSurah(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      {/* Quick pick buttons — one tap to load a sample ayah */}
      <div className="quick-picks">
        {quickPicks.map((pick, i) => (
          <button
            key={i}
            className="qpick"
            onClick={() => handleQuickPick(pick)}
          >
            {pick.label}
          </button>
        ))}
      </div>

      {/* Main CTA button — disabled while loading or field is empty */}
      <button
        className="analyze-btn"
        onClick={handleSubmit}
        disabled={!ayah.trim() || loading}
      >
        {loading ? 'Analyzing...' : 'Run Tadabbur Analysis →'}
      </button>
    </div>
  )
}
