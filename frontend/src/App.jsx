import { startTransition, useDeferredValue, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Languages,
  LoaderCircle,
  ScanSearch,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import './App.css'
import { content, interfaceLanguages, samples } from './content'

const API_BASE = import.meta.env.VITE_API_BASE ?? ''
const RECOMMENDED_MIN_WORDS = 15

function percentFormatter(language, value) {
  return new Intl.NumberFormat(language, {
    style: 'percent',
    maximumFractionDigits: 0,
  }).format(value)
}

function ConfidenceBar({ label, tone, value, language }) {
  return (
    <div className="confidence-row">
      <div className="confidence-header">
        <span>{label}</span>
        <strong>{percentFormatter(language, value)}</strong>
      </div>
      <div className="confidence-track" aria-hidden="true">
        <span
          className={`confidence-fill confidence-fill--${tone}`}
          style={{ width: `${Math.max(value * 100, 4)}%` }}
        />
      </div>
    </div>
  )
}

function App() {
  const [uiLanguage, setUiLanguage] = useState('en')
  const [articleText, setArticleText] = useState(samples[0].text)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const deferredText = useDeferredValue(articleText)

  const copy = content[uiLanguage]
  const typedWordCount = deferredText.trim()
    ? deferredText.trim().split(/\s+/).filter(Boolean).length
    : 0

  async function handleSubmit(event) {
    event.preventDefault()

    if (!articleText.trim()) {
      setResult(null)
      setError(copy.errors.empty)
      return
    }

    setIsSubmitting(true)
    setError('')

    try {
      const response = await fetch(`${API_BASE}/api/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: articleText }),
      })

      const data = await response.json()

      if (!response.ok) {
        setResult(null)

        if (data.error_code === 'EMPTY_INPUT') {
          setError(copy.errors.empty)
        } else if (data.error_code === 'TRANSLATION_UNAVAILABLE') {
          setError(copy.errors.translation)
        } else {
          setError(data.error || copy.errors.generic)
        }
        return
      }

      setResult(data)
    } catch {
      setResult(null)
      setError(copy.errors.generic)
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleUiLanguageChange(event) {
    const nextLanguage = event.target.value
    startTransition(() => {
      setUiLanguage(nextLanguage)
    })
  }

  function applySample(text) {
    startTransition(() => {
      setArticleText(text)
      setResult(null)
      setError('')
    })
  }

  function clearText() {
    setArticleText('')
    setResult(null)
    setError('')
  }

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <motion.header
        className="topbar"
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <div className="brand">
          <div className="brand-mark">
            <ShieldCheck size={18} />
          </div>
          <div>
            <p className="brand-name">TruthLens</p>
            <p className="brand-note">{copy.badge}</p>
          </div>
        </div>

        <label className="language-switcher">
          <Languages size={16} />
          <select value={uiLanguage} onChange={handleUiLanguageChange}>
            {interfaceLanguages.map((language) => (
              <option key={language.code} value={language.code}>
                {language.label}
              </option>
            ))}
          </select>
        </label>
      </motion.header>

      <main className="main-grid">
        <motion.section
          className="hero-panel"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="hero-kicker">
            <Sparkles size={16} />
            <span>{copy.eyebrow}</span>
          </div>

          <h1>{copy.title}</h1>
          <p className="hero-subtitle">{copy.subtitle}</p>
          <p className="hero-description">{copy.description}</p>

          <div className="hero-points" role="list">
            {copy.heroPoints.map((point) => (
              <div key={point} className="hero-point" role="listitem">
                <ArrowRight size={16} />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <section className="feature-section">
            <div className="section-heading">
              <BarChart3 size={16} />
              <h2>{copy.featureTitle}</h2>
            </div>

            <div className="feature-list">
              {copy.features.map((feature) => (
                <article key={feature.title} className="feature-item">
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </article>
              ))}
            </div>
          </section>
        </motion.section>

        <motion.section
          className="workspace-panel"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
        >
          <form className="composer" onSubmit={handleSubmit}>
            <div className="composer-header">
              <div>
                <p className="panel-kicker">{copy.composerKicker}</p>
                <h2>{copy.composerTitle}</h2>
              </div>
              <span
                className={`word-pill ${
                  typedWordCount < RECOMMENDED_MIN_WORDS ? 'is-warning' : ''
                }`}
              >
                {copy.wordCount(typedWordCount, RECOMMENDED_MIN_WORDS)}
              </span>
            </div>

            <textarea
              value={articleText}
              onChange={(event) => setArticleText(event.target.value)}
              placeholder={copy.composerPlaceholder}
            />

            <p className="composer-hint">{copy.composerHint}</p>

            <div className="sample-row">
              {samples.map((sample) => (
                <button
                  key={sample.code}
                  type="button"
                  className="sample-chip"
                  onClick={() => applySample(sample.text)}
                >
                  {copy.useSample}: {sample.label}
                </button>
              ))}
            </div>

            <div className="action-row">
              <button type="submit" className="primary-button" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <LoaderCircle className="spin" size={18} />
                    <span>{copy.analyzing}</span>
                  </>
                ) : (
                  <>
                    <ScanSearch size={18} />
                    <span>{copy.analyze}</span>
                  </>
                )}
              </button>

              <button type="button" className="ghost-button" onClick={clearText}>
                {copy.clear}
              </button>
            </div>
          </form>

          <section className="result-panel" aria-live="polite">
            <AnimatePresence mode="wait">
              {error ? (
                <motion.div
                  key="error"
                  className="feedback-block feedback-block--error"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="feedback-heading">
                    <AlertTriangle size={18} />
                    <h3>{error}</h3>
                  </div>
                </motion.div>
              ) : result ? (
                <motion.div
                  key="result"
                  className="feedback-block"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="result-header">
                    <div>
                      <p className="panel-kicker">{copy.resultKicker}</p>
                      <h3>{copy.resultTitle}</h3>
                    </div>
                    <div className="result-pills">
                      <span
                        className={`prediction-pill ${
                          result.prediction === 'REAL' ? 'is-real' : 'is-fake'
                        }`}
                      >
                        {copy.predictions[result.prediction]}
                      </span>
                      <span
                        className={`quality-pill ${
                          result.input_quality === 'short' ? 'is-warning' : ''
                        }`}
                      >
                        {result.input_quality === 'short'
                          ? copy.qualityShort
                          : copy.qualityStandard}
                      </span>
                    </div>
                  </div>

                  <div className="meta-grid">
                    <div className="meta-card">
                      <span>{copy.detectedLanguage}</span>
                      <strong>{result.detected_language.name}</strong>
                    </div>
                    <div className="meta-card">
                      <span>{copy.confidenceTitle}</span>
                      <strong>{copy.bands[result.confidence_band]}</strong>
                    </div>
                  </div>

                  {result.warnings?.length ? (
                    <div className="warning-stack">
                      {result.warnings.map((warning) => (
                        <div key={warning.code} className="warning-box">
                          <AlertTriangle size={16} />
                          <span>{copy.warnings[warning.code] || warning.message}</span>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  <div className="confidence-group">
                    <ConfidenceBar
                      label={copy.probabilityFake}
                      tone="fake"
                      value={result.confidence.fake}
                      language={uiLanguage}
                    />
                    <ConfidenceBar
                      label={copy.probabilityReal}
                      tone="real"
                      value={result.confidence.real}
                      language={uiLanguage}
                    />
                  </div>

                  <div className="translation-block">
                    <p className="panel-kicker">{copy.translatedText}</p>
                    <p>
                      {result.translation.applied
                        ? result.translation.text
                        : copy.translationNotNeeded}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  className="feedback-block feedback-block--empty"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <h3>{copy.emptyTitle}</h3>
                  <p>{copy.emptyBody}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </motion.section>
      </main>

      <motion.section
        className="support-grid"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.16, ease: 'easeOut' }}
      >
        <section className="support-panel">
          <p className="panel-kicker">{copy.howItWorksTitle}</p>
          <ol>
            {copy.howItWorks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </section>

        <section className="support-panel">
          <p className="panel-kicker">{copy.limitsTitle}</p>
          <ul>
            {copy.limits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </motion.section>
    </div>
  )
}

export default App
