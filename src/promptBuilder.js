import { documentTypeOptions, outputGoalOptions, outputLanguageOptions, toneOptions } from './siteData'

export function getAvailableGoalKeys(pathname) {
  if (pathname === '/pt-br/resumir-pdf-com-ia') {
    return ['summary', 'bullets', 'questions', 'flashcards', 'fichamento']
  }

  if (pathname === '/tools/pdf-study-prompt-generator') {
    return ['summary', 'bullets', 'questions', 'flashcards', 'literature']
  }

  return ['summary', 'bullets', 'questions', 'flashcards']
}

export function getStorageKey(pathname) {
  return `pdf-study-prompt:${pathname}`
}

export function trackEvent(eventName, payload = {}) {
  window.__lastAnalyticsEvent = { eventName, payload }
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: eventName, ...payload })
}

export function safeFilename(pathname) {
  return pathname.replaceAll('/', '-').replace(/^-/, '') || 'prompt'
}

export function resolveLegacyOption(options, rawValue, fallbackValue) {
  const match = options.find((option) => option.value === rawValue || option.legacyValues?.includes(rawValue))
  return match?.value || fallbackValue
}

export function getDocumentTypeLabel(value, locale) {
  return optionLabel(documentTypeOptions, value, locale)
}

export function getToneLabel(value, locale) {
  return optionLabel(toneOptions, value, locale)
}

export function getOutputLanguagePromptLabel(value) {
  return outputLanguageOptions.find((option) => option.value === value)?.promptLabel || 'English'
}

export function buildPromptPack({ locale, text, documentType, outputLanguage, tone, selectedGoals }) {
  const trimmedText = text.trim()
  if (!trimmedText) {
    return []
  }

  const intro = buildPromptIntro(locale, outputLanguage)
  const sourceTypeLine = sourceTypeLabel(locale, documentType)
  const toneLine = toneLabel(locale, tone)
  const boundaryLine = pastedTextBoundary(locale)
  const outputRequirementsLabel = outputRequirementsHeading(locale)
  const sourceTextHeading = sourceTextLabel(locale)

  return selectedGoals.map((goalKey) => {
    const goalLabel = outputGoalOptions[goalKey].label[locale] || outputGoalOptions[goalKey].label.en
    const taskLine = taskLabel(locale, goalLabel)
    const prompt = [
      intro,
      sourceTypeLine,
      taskLine,
      toneLine,
      boundaryLine,
      outputRequirementsLabel,
      outputRequirement(goalKey, locale),
      sourceTextHeading,
      trimmedText,
    ].join('\n')

    return {
      key: goalKey,
      title: goalLabel,
      prompt,
    }
  })
}

function optionLabel(options, value, locale) {
  const option = options.find((item) => item.value === value) || options[0]
  return option.label[locale] || option.label.en
}

function buildPromptIntro(locale, outputLanguage) {
  const language = getOutputLanguagePromptLabel(outputLanguage)

  if (locale === 'id') {
    return `Anda adalah asisten belajar akademik yang menulis dalam ${language}.`
  }

  if (locale === 'pt-BR') {
    return `Você é um assistente acadêmico de estudos que escreve em ${language}.`
  }

  return `You are an academic study assistant writing in ${language}.`
}

function sourceTypeLabel(locale, documentType) {
  const label = getDocumentTypeLabel(documentType, locale)

  if (locale === 'id') {
    return `Jenis sumber: ${label}.`
  }

  if (locale === 'pt-BR') {
    return `Tipo da fonte: ${label}.`
  }

  return `Source type: ${label}.`
}

function taskLabel(locale, goalLabel) {
  if (locale === 'id') {
    return `Tugas: ${goalLabel}.`
  }

  if (locale === 'pt-BR') {
    return `Tarefa: ${goalLabel}.`
  }

  return `Task: ${goalLabel}.`
}

function toneLabel(locale, tone) {
  const label = getToneLabel(tone, locale)

  if (locale === 'id') {
    return `Gaya: ${label}.`
  }

  if (locale === 'pt-BR') {
    return `Tom: ${label}.`
  }

  return `Tone: ${label}.`
}

function pastedTextBoundary(locale) {
  if (locale === 'id') {
    return 'Penting: teks di bawah ini ditempel dari PDF atau dokumen. Jangan mengklaim Anda mengunggah atau membaca file PDF asli secara langsung.'
  }

  if (locale === 'pt-BR') {
    return 'Importante: o texto abaixo foi colado de um PDF ou documento. Não afirme que você enviou ou leu o arquivo PDF original diretamente.'
  }

  return 'Important: The text below was pasted from a PDF or document. Do not claim you uploaded or read the original PDF file directly.'
}

function outputRequirementsHeading(locale) {
  if (locale === 'id') {
    return 'Persyaratan output:'
  }

  if (locale === 'pt-BR') {
    return 'Requisitos de saída:'
  }

  return 'Output requirements:'
}

function sourceTextLabel(locale) {
  if (locale === 'id') {
    return 'Teks sumber:'
  }

  if (locale === 'pt-BR') {
    return 'Texto-fonte:'
  }

  return 'Source text:'
}

function outputRequirement(goalKey, locale) {
  const requirements = {
    summary: {
      default: 'Return a concise study summary with 1 short overview paragraph and 5 takeaways.',
      id: 'Buat ringkasan singkat dengan 1 paragraf inti dan 5 poin utama.',
      'pt-BR': 'Crie um resumo curto com 1 parágrafo principal e 5 tópicos essenciais.',
    },
    bullets: {
      default: 'Return 7 bullet points with definitions, facts, and why they matter.',
      id: 'Buat 7 poin penting berisi konsep, fakta, dan alasan mengapa itu penting.',
      'pt-BR': 'Liste 7 tópicos com conceitos, fatos e por que eles importam.',
    },
    questions: {
      default: 'Return 8 review questions with short answer keys.',
      id: 'Buat 8 pertanyaan belajar beserta jawaban singkat.',
      'pt-BR': 'Gere 8 perguntas de revisão com respostas curtas.',
    },
    flashcards: {
      default: 'Return a flashcard table with term, explanation, and memory cue.',
      id: 'Buat tabel flashcard berisi istilah, penjelasan, dan pengingat singkat.',
      'pt-BR': 'Crie uma tabela de flashcards com termo, explicação e dica de memorização.',
    },
    literature: {
      default: 'Return literature notes with theme, evidence, method, limitation, and citation placeholder.',
      id: 'Buat catatan literatur dengan tema, bukti, metode, keterbatasan, dan placeholder sitasi.',
      'pt-BR': 'Crie notas de literatura com tema, evidência, método, limitação e espaço para citação.',
    },
    fichamento: {
      default: 'Return an academic fichamento with reference, core argument, supporting ideas, and application notes.',
      id: 'Buat fichamento akademik dengan referensi, argumen inti, ide pendukung, dan catatan aplikasi.',
      'pt-BR': 'Monte um fichamento com referência, argumento central, ideias de apoio e notas de aplicação.',
    },
  }

  return requirements[goalKey][locale] || requirements[goalKey].default
}

export function exportMarkdown(pathname, sections) {
  const markdown = sections
    .map((section) => `## ${section.title}\n\n${section.prompt}`)
    .join('\n\n')

  const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${safeFilename(pathname)}-prompt-pack.md`
  link.click()
  URL.revokeObjectURL(url)
  return markdown
}
