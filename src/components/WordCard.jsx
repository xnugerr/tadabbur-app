import { useState } from 'react'

// Props:
// word  — single word object from Gemini's JSON response
// index — position number (not used visually but good practice to pass)
export default function WordCard({ word, index }) {
  // open controls whether the expanded section is visible
  const [open, setOpen] = useState(false)

  return (
    <div
      className={`word-card ${open ? 'open' : ''}`}
      onClick={() => setOpen(!open)}  // toggle on click
    >

      {/* ---- TOP ROW — always visible ---- */}
      <div className="wc-top">

        {/* Left column: Arabic word */}
        <div className="wc-arabic-col">
          <div className="wc-arabic">{word.arabic}</div>
        </div>

        {/* Right column: tags + translation */}
        <div className="wc-main">
          <div className="wc-tags">
            {word.root && (
              <span className="tag tag-root">Root: {word.root}</span>
            )}
            {word.irab && (
              <span className="tag tag-irab">{word.irab}</span>
            )}
            {word.pattern && (
              <span className="tag tag-pattern">{word.pattern}</span>
            )}
          </div>
          <div className="wc-translation">{word.translation}</div>
          <div className="wc-translit">{word.transliteration}</div>
        </div>
      </div>

      {/* ---- EXPANDED SECTION — only visible when open === true (CSS handles this) ---- */}
      <div className="wc-expanded">

        {/* 2-column detail grid */}
        <div className="exp-grid">
          <div className="exp-item">
            <div className="exp-label">Root</div>
            <div className="exp-arabic">{word.root}</div>
            <div className="exp-value" style={{ marginTop: '4px' }}>
              {word.root_meaning}
            </div>
          </div>

          <div className="exp-item">
            <div className="exp-label">Pattern (Wazn)</div>
            <div className="exp-arabic">{word.pattern}</div>
            <div className="exp-value" style={{ marginTop: '4px' }}>
              {word.pattern_effect}
            </div>
          </div>

          <div className="exp-item">
            <div className="exp-label">I'rab Role</div>
            <div className="exp-value">{word.irab}</div>
          </div>

          <div className="exp-item">
            <div className="exp-label">Vowel Marker</div>
            <div className="exp-value">{word.irab_marker}</div>
          </div>
        </div>

        {/* Depth of meaning — the core tadabbur insight per word */}
        {word.depth && (
          <div className="wc-depth">
            <div className="depth-label">Depth of Meaning</div>
            {word.depth}
          </div>
        )}

      </div>
    </div>
  )
}
