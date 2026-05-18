import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  buildPromptPack,
  exportMarkdown,
  getAvailableGoalKeys,
  getStorageKey,
  resolveLegacyOption,
  trackEvent,
} from './promptBuilder'
import { fallbackRoute } from './routing'
import { buildSchema } from './schema'
import {
  defaultRoute,
  documentTypeOptions,
  outputGoalOptions,
  outputLanguageOptions,
  pageData,
  routeLocaleLabels,
  toneOptions,
  uiCopy,
} from './siteData'

function PromptPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const page = pageData[location.pathname] || pageData[defaultRoute]
  const ui = uiCopy[page.locale]
  const availableGoalKeys = useMemo(() => getAvailableGoalKeys(location.pathname), [location.pathname])
  const storageKey = useMemo(() => getStorageKey(location.pathname), [location.pathname])
  const defaultState = useMemo(() => buildDefaultState(page.locale, availableGoalKeys), [page.locale, availableGoalKeys])
  const draftRef = useRef(defaultState)
  const generatedSectionsRef = useRef(defaultState.generatedSections)

  const [text, setText] = useState(defaultState.text)
  const [documentType, setDocumentType] = useState(defaultState.documentType)
  const [outputLanguage, setOutputLanguage] = useState(defaultState.outputLanguage)
  const [tone, setTone] = useState(defaultState.tone)
  const [selectedGoals, setSelectedGoals] = useState(defaultState.selectedGoals)
  const [generatedSections, setGeneratedSections] = useState(defaultState.generatedSections)

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey)
    if (!saved) {
      applyState(defaultState, {
        draftRef,
        generatedSectionsRef,
        setText,
        setDocumentType,
        setOutputLanguage,
        setTone,
        setSelectedGoals,
        setGeneratedSections,
      })
      return
    }

    try {
      const parsed = JSON.parse(saved)
      const nextState = hydrateStoredState(parsed, page.locale, availableGoalKeys)
      applyState(nextState, {
        draftRef,
        generatedSectionsRef,
        setText,
        setDocumentType,
        setOutputLanguage,
        setTone,
        setSelectedGoals,
        setGeneratedSections,
      })
    } catch {
      window.localStorage.removeItem(storageKey)
      applyState(defaultState, {
        draftRef,
        generatedSectionsRef,
        setText,
        setDocumentType,
        setOutputLanguage,
        setTone,
        setSelectedGoals,
        setGeneratedSections,
      })
    }
  }, [availableGoalKeys, defaultState, page.locale, storageKey])

  useEffect(() => {
    document.title = page.title
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', page.description)
  }, [page])

  useEffect(() => {
    const payload = { text, documentType, outputLanguage, tone, selectedGoals }
    window.localStorage.setItem(storageKey, JSON.stringify(payload))
  }, [documentType, outputLanguage, selectedGoals, storageKey, text, tone])

  const schemaJson = useMemo(() => JSON.stringify(buildSchema(page)), [page])

  function updateDraft(patch) {
    draftRef.current = {
      ...draftRef.current,
      ...patch,
    }
  }

  function updateGeneratedSections(nextSections) {
    generatedSectionsRef.current = nextSections
    setGeneratedSections(nextSections)
  }

  function toggleGoal(goal) {
    setSelectedGoals((current) => {
      let nextGoals = current

      if (current.includes(goal)) {
        if (current.length === 1) {
          updateDraft({ selectedGoals: current })
          return current
        }
        nextGoals = current.filter((item) => item !== goal)
      } else {
        nextGoals = [...current, goal]
      }

      updateDraft({ selectedGoals: nextGoals })
      return nextGoals
    })
  }

  function handleGenerate() {
    const next = buildPromptPack({ locale: page.locale, ...draftRef.current })
    updateGeneratedSections(next)
    trackEvent('generate_prompt', {
      page: location.pathname,
      goals: draftRef.current.selectedGoals.join(','),
      locale: page.locale,
    })
  }

  async function handleCopy() {
    const combined = generatedSectionsRef.current.map((section) => `${section.title}\n${section.prompt}`).join('\n\n')
    await navigator.clipboard.writeText(combined)
    trackEvent('copy_output', {
      page: location.pathname,
      sections: generatedSectionsRef.current.length,
    })
  }

  function handleExport() {
    exportMarkdown(location.pathname, generatedSectionsRef.current)
    trackEvent('export_markdown', {
      page: location.pathname,
      sections: generatedSectionsRef.current.length,
    })
  }

  function handleExample(textValue, label) {
    updateDraft({ text: textValue })
    setText(textValue)
    trackEvent('click_example', {
      page: location.pathname,
      label,
    })
  }

  function handlePageSwitch(path) {
    trackEvent('language_switch', {
      from: location.pathname,
      to: path,
    })
    navigate(path)
  }

  return (
    <div className="page-shell">
      <script type="application/ld+json">{schemaJson}</script>
      <header className="hero">
        <div>
          <p className="eyebrow">{ui.keywordLabel}: {page.primaryKeyword}</p>
          <h1>{page.heroTitle}</h1>
          <p className="lede">{page.heroDescription}</p>
          <p className="notice">{page.notice}</p>
        </div>
        <div className="hero-meta">
          <div>
            <strong>{ui.intentLabel}</strong>
            <p>{page.intent}</p>
          </div>
          <div>
            <strong>{ui.validationEventsLabel}</strong>
            <p>{ui.validationEventsValue}</p>
          </div>
        </div>
      </header>

      <main className="layout">
        <section className="card tool-card">
          <div className="section-head">
            <div>
              <h2>{ui.toolTitle}</h2>
              <p>{ui.toolDescription}</p>
            </div>
            <div aria-label={ui.switcherLabel} className="route-switcher">
              {Object.entries(pageData).map(([path, item]) => (
                <button key={path} className={path === location.pathname ? 'active' : ''} onClick={() => handlePageSwitch(path)} type="button">
                  {routeLocaleLabels[page.locale]?.[item.locale] || routeLocaleLabels.en[item.locale]}
                </button>
              ))}
            </div>
          </div>

          <label className="field">
            <span>{ui.sourceTextLabel}</span>
            <textarea
              data-testid="source-text"
              placeholder={ui.sourceTextPlaceholder}
              rows="10"
              value={text}
              onChange={(event) => {
                updateDraft({ text: event.target.value })
                setText(event.target.value)
              }}
            />
          </label>

          <div className="grid two-up">
            <label className="field">
              <span>{ui.documentTypeLabel}</span>
              <select
                aria-label={ui.documentTypeLabel}
                value={documentType}
                onChange={(event) => {
                  updateDraft({ documentType: event.target.value })
                  setDocumentType(event.target.value)
                }}
              >
                {documentTypeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label[page.locale] || option.label.en}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>{ui.outputLanguageLabel}</span>
              <select
                aria-label={ui.outputLanguageLabel}
                value={outputLanguage}
                onChange={(event) => {
                  updateDraft({ outputLanguage: event.target.value })
                  setOutputLanguage(event.target.value)
                }}
              >
                {outputLanguageOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label[page.locale] || option.label.en}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>{ui.toneLabel}</span>
              <select
                aria-label={ui.toneLabel}
                value={tone}
                onChange={(event) => {
                  updateDraft({ tone: event.target.value })
                  setTone(event.target.value)
                }}
              >
                {toneOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label[page.locale] || option.label.en}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="field">
            <span>{ui.outputGoalsLabel}</span>
            <div className="goal-list">
              {availableGoalKeys.map((goal) => (
                <label className="goal-chip" key={goal}>
                  <input checked={selectedGoals.includes(goal)} onChange={() => toggleGoal(goal)} type="checkbox" />
                  <span>{outputGoalOptions[goal].label[page.locale] || outputGoalOptions[goal].label.en}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="tool-actions">
            <button className="primary" onClick={handleGenerate} type="button">
              {ui.generateButton}
            </button>
            <button disabled={!generatedSections.length} onClick={handleCopy} type="button">
              {ui.copyButton}
            </button>
            <button disabled={!generatedSections.length} onClick={handleExport} type="button">
              {ui.exportButton}
            </button>
          </div>

          <div className="example-list">
            {page.examples.map((example) => (
              <button key={example.label} onClick={() => handleExample(example.text, example.label)} type="button">
                {example.label}
              </button>
            ))}
          </div>
        </section>

        <section className="card output-card">
          <div className="section-head">
            <div>
              <h2>{ui.generatedTitle}</h2>
              <p>{ui.generatedDescription}</p>
            </div>
          </div>
          {generatedSections.length ? (
            <div className="prompt-list">
              {generatedSections.map((section) => (
                <article className="prompt-block" key={section.key}>
                  <h3>{section.title}</h3>
                  <pre>{section.prompt}</pre>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">{ui.emptyState}</div>
          )}
        </section>

        <section className="card content-card">
          <h2>{ui.positioningTitle}</h2>
          <ul>
            <li>{ui.keywordLabel}: {page.primaryKeyword}</li>
            {ui.positioningBullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </section>

        <section className="card faq-card">
          <h2>{ui.faqTitle}</h2>
          <div className="faq-list">
            {page.faqs.map((faq) => (
              <article key={faq.q}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="card links-card">
          <h2>{ui.relatedPagesTitle}</h2>
          <div className="related-links">
            {page.relatedLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

function buildDefaultState(locale, availableGoalKeys) {
  return {
    text: '',
    documentType: documentTypeOptions[0].value,
    outputLanguage: defaultOutputLanguage(locale),
    tone: toneOptions[0].value,
    selectedGoals: availableGoalKeys.slice(0, 2),
    generatedSections: [],
  }
}

function hydrateStoredState(parsed, locale, availableGoalKeys) {
  const defaultState = buildDefaultState(locale, availableGoalKeys)
  const documentType = resolveLegacyOption(documentTypeOptions, parsed.documentType, defaultState.documentType)
  const outputLanguage = resolveLegacyOption(outputLanguageOptions, parsed.outputLanguage, defaultState.outputLanguage)
  const tone = resolveLegacyOption(toneOptions, parsed.tone, defaultState.tone)
  const selectedGoals = (parsed.selectedGoals || []).filter((goal) => availableGoalKeys.includes(goal))
  const nextSelectedGoals = selectedGoals.length ? selectedGoals : defaultState.selectedGoals
  const text = parsed.text || ''

  return {
    text,
    documentType,
    outputLanguage,
    tone,
    selectedGoals: nextSelectedGoals,
    generatedSections: text
      ? buildPromptPack({
          locale,
          text,
          documentType,
          outputLanguage,
          tone,
          selectedGoals: nextSelectedGoals,
        })
      : [],
  }
}

function applyState(state, setters) {
  setters.draftRef.current = {
    text: state.text,
    documentType: state.documentType,
    outputLanguage: state.outputLanguage,
    tone: state.tone,
    selectedGoals: state.selectedGoals,
  }
  setters.generatedSectionsRef.current = state.generatedSections
  setters.setText(state.text)
  setters.setDocumentType(state.documentType)
  setters.setOutputLanguage(state.outputLanguage)
  setters.setTone(state.tone)
  setters.setSelectedGoals(state.selectedGoals)
  setters.setGeneratedSections(state.generatedSections)
}

function defaultOutputLanguage(locale) {
  if (locale === 'id') return 'id'
  if (locale === 'pt-BR') return 'pt-BR'
  return 'en'
}

function FallbackRoute() {
  return <Navigate replace to={fallbackRoute()} />
}

export default function App() {
  return (
    <Routes>
      {Object.keys(pageData).map((path) => (
        <Route element={<PromptPage />} key={path} path={path} />
      ))}
      <Route element={<FallbackRoute />} path="*" />
    </Routes>
  )
}
