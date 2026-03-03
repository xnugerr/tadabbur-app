import WordCard from './WordCard'

// Props:
// result — the JSON object returned by Gemini via the serverless function
export default function TadabburResult({ result }) {
  return (
    <div className="result-section">

      {/* ---- Verse banner at the top ---- */}
      <div className="verse-banner">
        <div className="verse-ref">{result.surah}</div>
        <div className="verse-arabic">{result.ayah}</div>

        {/* Overall insight paragraph */}
        {result.overall_insight && (
          <div className="insight-box">
            <div className="insight-label">Overall Insight</div>
            {result.overall_insight}
          </div>
        )}
      </div>

      {/* ---- Word by word cards ---- */}
      {result.words && result.words.length > 0 && (
        <>
          <div className="words-header">
            Word-by-Word Analysis — Click Each Word to Expand
          </div>
          <div className="word-cards">
            {/* Map over the words array — each word gets its own WordCard */}
            {result.words.map((word, i) => (
              <WordCard key={i} word={word} index={i} />
            ))}
          </div>
        </>
      )}

      {/* ---- Best single tadabbur insight ---- */}
      {result.tadabbur_moment && (
        <div className="tadabbur-moment">
          <div className="tm-label">✦ Tadabbur Moment</div>
          <div className="tm-arabic">تدبّر</div>
          <div className="tm-text">{result.tadabbur_moment}</div>
        </div>
      )}

    </div>
  )
}
