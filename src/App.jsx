import { useState } from 'react'
import AyahInput from './components/AyahInput'
import TadabburResult from './components/TadabburResult'

// Sample ayahs the user can load with one tap
const QUICK_PICKS = [
  { label: 'Al-Fatiha 1:1', arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', ref: 'Al-Fatiha 1:1' },
  { label: 'Al-Baqarah 2:2', arabic: 'ذَٰلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ هُدًى لِّلْمُتَّقِينَ', ref: 'Al-Baqarah 2:2' },
  { label: "Al-'Asr 103:3", arabic: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ', ref: "Al-'Asr 103:3" },
  { label: 'Al-Ikhlas 112:1', arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ', ref: 'Al-Ikhlas 112:1' },
]

export default function App() {
  // useState creates a variable that, when changed, re-renders the UI
  const [result, setResult] = useState(null)   // the AI analysis object
  const [loading, setLoading] = useState(false) // true while waiting for Gemini
  const [error, setError] = useState(null)      // error message string or null
  const [history, setHistory] = useState([])    // array of past analyses

  // Called when user clicks "Run Tadabbur Analysis"
  async function analyzeAyah(ayah, surah) {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      // POST request to our Netlify serverless function
      const response = await fetch('/.netlify/functions/tadabbur', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ayah, surah }),
      })

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`)
      }

      const data = await response.json()

      if (data.error) {
        throw new Error(data.error)
      }

      setResult(data)

      // Prepend to history, remove duplicates, keep max 5
      setHistory(prev => [
        { arabic: ayah, ref: surah, data },
        ...prev.filter(h => h.arabic !== ayah).slice(0, 4)
      ])

    } catch (err) {
      setError(err.message || 'Analysis failed. Please try again.')
    } finally {
      // Always runs — turns off loading spinner
      setLoading(false)
    }
  }

  return (
    <div className="wrap">
      <header>
        <div className="hdr">
          <div>
            <div className="eyebrow">AI-Powered Quranic Analysis</div>
            <h1>Tadabbur <em>Lab</em></h1>
          </div>
          <div className="hdr-arabic">تدبّر</div>
        </div>
      </header>

      {/* Input form — receives onAnalyze as a prop (function passed down) */}
      <AyahInput
        onAnalyze={analyzeAyah}
        loading={loading}
        quickPicks={QUICK_PICKS}
      />

      {/* Conditional rendering — only shows if error exists */}
      {error && <div className="error-box">⚠ {error}</div>}

      {/* Loading spinner */}
      {loading && (
        <div className="loading">
          <div className="loading-arabic">بِسْمِ اللَّهِ</div>
          <div className="loading-text">Analyzing with Gemini...</div>
        </div>
      )}

      {/* Results — only shows when we have data and not loading */}
      {result && !loading && (
        <TadabburResult result={result} />
      )}

      {/* History panel */}
      {history.length > 0 && !loading && (
        <div className="history-section">
          <div className="history-label">Recent Analyses</div>
          <div className="history-items">
            {history.map((h, i) => (
              <div
                key={i}
                className="history-item"
                onClick={() => setResult(h.data)}
              >
                <div className="hi-arabic">{h.arabic}</div>
                <div className="hi-ref">{h.ref}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
