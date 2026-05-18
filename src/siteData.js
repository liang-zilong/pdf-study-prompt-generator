export const pageData = {
  '/tools/pdf-study-prompt-generator': {
    locale: 'en',
    title: 'PDF Study Prompt Generator | Summaries, Flashcards, Review Questions',
    description:
      'Paste text from a PDF, article, or lecture note and generate reusable prompts for summaries, flashcards, review questions, and literature notes.',
    heroTitle: 'PDF Study Prompt Generator',
    heroDescription:
      'Turn pasted PDF text into reusable prompts for summaries, study questions, flashcards, and literature notes.',
    notice:
      'This MVP does not upload or read PDF files directly. Paste text you copied from the document first.',
    primaryKeyword: 'pdf study prompt generator',
    intent: 'Create study-ready prompts from pasted document text without needing PDF upload.',
    examples: [
      {
        label: 'Lecture notes',
        text: 'Week 4 biology lecture notes on cellular respiration, ATP production, glycolysis, Krebs cycle, and likely exam concepts.',
      },
      {
        label: 'Journal abstract',
        text: 'Abstract from a psychology paper about sleep quality, memory retention, and study scheduling among university students.',
      },
      {
        label: 'Literature notes',
        text: 'Pasted excerpts from three research papers about AI tutoring, learning outcomes, and gaps for a literature review section.',
      },
    ],
    faqs: [
      {
        q: 'Can this tool upload my PDF?',
        a: 'No. This version is a prompt generator for pasted text only, so users should copy the relevant text from a PDF, article, or note first.',
      },
      {
        q: 'Which AI tools can I use with the output?',
        a: 'The prompt pack is written for ChatGPT, Claude, Gemini, and similar assistants that accept long text input.',
      },
      {
        q: 'What outputs work best?',
        a: 'Summary, key points, review questions, flashcards, and literature notes are the clearest use cases for this MVP.',
      },
      {
        q: 'How should I validate this page?',
        a: 'Track prompt generation, copy, markdown export, example clicks, and language-switch actions together with GSC impressions and CTR.',
      },
    ],
    relatedLinks: [
      { to: '/id/ringkas-pdf-ai', label: 'Bahasa Indonesia version' },
      { to: '/pt-br/resumir-pdf-com-ia', label: 'Português do Brasil version' },
    ],
    schemaLanguage: 'en',
  },
  '/id/ringkas-pdf-ai': {
    locale: 'id',
    title: 'Ringkas PDF AI Bahasa Indonesia | Prompt Ringkasan & Pertanyaan Belajar',
    description:
      'Tempel teks dari PDF, jurnal, atau materi kuliah lalu buat prompt ringkasan, poin penting, pertanyaan kuis, dan kartu belajar dalam Bahasa Indonesia.',
    heroTitle: 'Ringkas Teks PDF dengan AI dalam Bahasa Indonesia',
    heroDescription:
      'Tempel teks dari PDF, jurnal, atau materi kuliah lalu buat prompt ringkasan, poin penting, dan pertanyaan belajar dalam Bahasa Indonesia.',
    notice:
      'Versi ini bukan upload atau analisis PDF otomatis. Gunakan teks yang Anda salin dari dokumen.',
    primaryKeyword: 'ringkas pdf ai',
    intent: 'Pengguna ingin meringkas teks PDF atau jurnal menjadi prompt belajar berbahasa Indonesia.',
    examples: [
      {
        label: 'Materi kuliah',
        text: 'Catatan kuliah ekonomi tentang inflasi, suku bunga, kebijakan moneter, dan contoh soal ujian tengah semester.',
      },
      {
        label: 'Abstrak jurnal',
        text: 'Abstrak jurnal pendidikan tentang efektivitas blended learning, metode penelitian, hasil utama, dan implikasi praktis.',
      },
      {
        label: 'Cuplikan skripsi',
        text: 'Cuplikan landasan teori skripsi tentang perilaku konsumen digital, variabel penelitian, dan hipotesis utama.',
      },
    ],
    faqs: [
      {
        q: 'Apakah saya bisa upload file PDF langsung?',
        a: 'Belum. Halaman ini hanya membantu membuat prompt dari teks yang Anda tempel dari PDF, jurnal, atau artikel ilmiah.',
      },
      {
        q: 'Prompt ini cocok untuk siapa?',
        a: 'Cocok untuk mahasiswa, peneliti, dan pelajar yang ingin membuat ringkasan, poin penting, pertanyaan kuis, atau kartu belajar dengan cepat.',
      },
      {
        q: 'Apakah bisa dipakai untuk skripsi atau artikel ilmiah?',
        a: 'Ya, terutama untuk meringkas teks, menyusun poin penting, dan membuat pertanyaan belajar dari bagian skripsi atau artikel ilmiah.',
      },
      {
        q: 'Bagaimana cara mengukur apakah halaman ini berguna?',
        a: 'Pantau aksi membuat prompt, menyalin hasil, mengekspor markdown, klik contoh, dan ganti bahasa lalu bandingkan dengan impresi GSC untuk kata kunci lokal.',
      },
    ],
    relatedLinks: [
      { to: '/tools/pdf-study-prompt-generator', label: 'Hub bahasa Inggris' },
      { to: '/pt-br/resumir-pdf-com-ia', label: 'Versi Portugis Brasil' },
    ],
    schemaLanguage: 'id-ID',
  },
  '/pt-br/resumir-pdf-com-ia': {
    locale: 'pt-BR',
    title: 'Resumir PDF com IA em Português | Prompt para Resumo, Tópicos e Fichamento',
    description:
      'Cole o texto do PDF, artigo ou TCC e gere um prompt em português para resumo, tópicos principais, perguntas de revisão, cartões de estudo e fichamento.',
    heroTitle: 'Resumir Texto de PDF com IA em Português',
    heroDescription:
      'Cole o texto do PDF, artigo ou TCC e gere um prompt em português para resumo, tópicos principais e perguntas de revisão.',
    notice:
      'Esta versão não faz upload nem leitura automática do PDF. Funciona com texto colado do documento.',
    primaryKeyword: 'resumir pdf com ia',
    intent: 'Usuários querem transformar texto de PDF, artigo ou TCC em prompts de estudo em português.',
    examples: [
      {
        label: 'Notas de aula',
        text: 'Anotações de aula sobre revolução industrial, impactos sociais, causas econômicas e possíveis perguntas de prova.',
      },
      {
        label: 'Resumo de artigo',
        text: 'Trecho de artigo acadêmico sobre saúde pública, metodologia, principais resultados e limitações do estudo.',
      },
      {
        label: 'Trecho de TCC',
        text: 'Texto de TCC com revisão teórica, referências principais, objetivo geral e pontos para fichamento acadêmico.',
      },
    ],
    faqs: [
      {
        q: 'Posso enviar o arquivo PDF inteiro?',
        a: 'Ainda não. A validação atual é focada em texto colado do PDF, artigo, apostila ou TCC.',
      },
      {
        q: 'Esse prompt ajuda com TCC e fichamento?',
        a: 'Sim. O fluxo foi escrito para resumo acadêmico, perguntas de revisão, cartões de estudo e fichamento com contexto local de TCC.',
      },
      {
        q: 'Qual IA posso usar depois?',
        a: 'Você pode copiar o prompt para ChatGPT, Claude, Gemini ou outro assistente que aceite textos longos.',
      },
      {
        q: 'Como validar se o MVP tem demanda?',
        a: 'Meça ações de gerar prompt, copiar, exportar em markdown, clicar nos exemplos e trocar o idioma junto com impressões e CTR no Google Search Console.',
      },
    ],
    relatedLinks: [
      { to: '/tools/pdf-study-prompt-generator', label: 'Versão em inglês' },
      { to: '/id/ringkas-pdf-ai', label: 'Versão em indonésio' },
    ],
    schemaLanguage: 'pt-BR',
  },
}

export const defaultRoute = '/tools/pdf-study-prompt-generator'

export const routeLocaleLabels = {
  en: {
    en: 'English',
    id: 'Bahasa Indonesia',
    'pt-BR': 'Português do Brasil',
  },
  id: {
    en: 'Bahasa Inggris',
    id: 'Bahasa Indonesia',
    'pt-BR': 'Portugis Brasil',
  },
  'pt-BR': {
    en: 'Inglês',
    id: 'Indonésio',
    'pt-BR': 'Português do Brasil',
  },
}

export const outputGoalOptions = {
  summary: {
    label: {
      en: 'Summary',
      id: 'Ringkasan',
      'pt-BR': 'Resumo',
    },
  },
  bullets: {
    label: {
      en: 'Key points',
      id: 'Poin penting',
      'pt-BR': 'Tópicos principais',
    },
  },
  questions: {
    label: {
      en: 'Review questions',
      id: 'Pertanyaan belajar',
      'pt-BR': 'Perguntas de revisão',
    },
  },
  flashcards: {
    label: {
      en: 'Flashcards',
      id: 'Kartu belajar',
      'pt-BR': 'Cartões de estudo',
    },
  },
  literature: {
    label: {
      en: 'Literature notes',
      id: 'Catatan literatur',
      'pt-BR': 'Notas de literatura',
    },
  },
  fichamento: {
    label: {
      en: 'Fichamento',
      id: 'Fichamento',
      'pt-BR': 'Fichamento',
    },
  },
}

export const documentTypeOptions = [
  {
    value: 'lecture-notes',
    legacyValues: ['Lecture notes'],
    label: {
      en: 'Lecture notes',
      id: 'Catatan kuliah',
      'pt-BR': 'Notas de aula',
    },
  },
  {
    value: 'journal-article',
    legacyValues: ['Journal article'],
    label: {
      en: 'Journal article',
      id: 'Artikel jurnal',
      'pt-BR': 'Artigo acadêmico',
    },
  },
  {
    value: 'research-paper',
    legacyValues: ['Research paper'],
    label: {
      en: 'Research paper',
      id: 'Makalah penelitian',
      'pt-BR': 'Artigo de pesquisa',
    },
  },
  {
    value: 'course-handout',
    legacyValues: ['Course handout'],
    label: {
      en: 'Course handout',
      id: 'Handout mata kuliah',
      'pt-BR': 'Apostila de curso',
    },
  },
  {
    value: 'thesis-excerpt',
    legacyValues: ['TCC / Skripsi excerpt'],
    label: {
      en: 'TCC / Skripsi excerpt',
      id: 'Cuplikan TCC / skripsi',
      'pt-BR': 'Trecho de TCC / monografia',
    },
  },
]

export const toneOptions = [
  {
    value: 'exam-ready',
    legacyValues: ['Exam-ready'],
    label: {
      en: 'Exam-ready',
      id: 'Siap ujian',
      'pt-BR': 'Pronto para prova',
    },
  },
  {
    value: 'simple',
    legacyValues: ['Simple'],
    label: {
      en: 'Simple',
      id: 'Sederhana',
      'pt-BR': 'Simples',
    },
  },
  {
    value: 'academic',
    legacyValues: ['Academic'],
    label: {
      en: 'Academic',
      id: 'Akademik',
      'pt-BR': 'Acadêmico',
    },
  },
  {
    value: 'step-by-step',
    legacyValues: ['Step-by-step'],
    label: {
      en: 'Step-by-step',
      id: 'Langkah demi langkah',
      'pt-BR': 'Passo a passo',
    },
  },
]

export const outputLanguageOptions = [
  {
    value: 'en',
    legacyValues: ['English'],
    label: {
      en: 'English',
      id: 'Bahasa Inggris',
      'pt-BR': 'Inglês',
    },
    promptLabel: 'English',
  },
  {
    value: 'id',
    legacyValues: ['Bahasa Indonesia'],
    label: {
      en: 'Bahasa Indonesia',
      id: 'Bahasa Indonesia',
      'pt-BR': 'Indonésio',
    },
    promptLabel: 'Bahasa Indonesia',
  },
  {
    value: 'pt-BR',
    legacyValues: ['Português do Brasil'],
    label: {
      en: 'Português do Brasil',
      id: 'Portugis Brasil',
      'pt-BR': 'Português do Brasil',
    },
    promptLabel: 'Português do Brasil',
  },
]

export const uiCopy = {
  en: {
    keywordLabel: 'Keyword',
    intentLabel: 'User intent',
    validationEventsLabel: 'Validation events',
    validationEventsValue: 'Prompt generation, copy, markdown export, example clicks, and language switching.',
    toolTitle: 'Paste text and generate a prompt pack',
    toolDescription: 'Above-the-fold tool first. Pasted-text-only workflow. No fake PDF upload claims.',
    switcherLabel: 'Language pages',
    sourceTextLabel: 'Pasted source text',
    sourceTextPlaceholder: 'Paste text copied from a PDF, journal article, lecture note, or TCC excerpt.',
    documentTypeLabel: 'Document type',
    outputLanguageLabel: 'Output language',
    toneLabel: 'Tone',
    outputGoalsLabel: 'Output goals',
    generateButton: 'Generate prompt pack',
    copyButton: 'Copy all prompts',
    exportButton: 'Export markdown',
    generatedTitle: 'Generated prompts',
    generatedDescription: 'Copy these into ChatGPT, Claude, Gemini, or another LLM.',
    emptyState: 'Generate prompts to see summary, key point, review question, flashcard, or literature-note instructions here.',
    positioningTitle: 'How this MVP is positioned',
    positioningBullets: [
      'Workflow: paste text copied from a PDF or study material, then generate prompts.',
      'Core feature: no backend, no upload, no OCR, only prompt-pack generation with copy/export.',
      'Feedback loop: GSC impressions + interaction events + user copy rate.',
    ],
    faqTitle: 'FAQ',
    relatedPagesTitle: 'Related pages',
  },
  id: {
    keywordLabel: 'Kata kunci target',
    intentLabel: 'Niat pengguna',
    validationEventsLabel: 'Event validasi',
    validationEventsValue: 'Pembuatan prompt, salin hasil, ekspor markdown, klik contoh, dan ganti bahasa.',
    toolTitle: 'Tempel teks dan buat paket prompt',
    toolDescription: 'Tool langsung di atas fold. Khusus teks tempel. Tidak mengklaim upload PDF palsu.',
    switcherLabel: 'Halaman bahasa',
    sourceTextLabel: 'Teks sumber yang ditempel',
    sourceTextPlaceholder: 'Tempel teks yang disalin dari PDF, artikel jurnal, catatan kuliah, atau cuplikan skripsi.',
    documentTypeLabel: 'Jenis dokumen',
    outputLanguageLabel: 'Bahasa output',
    toneLabel: 'Gaya',
    outputGoalsLabel: 'Tujuan output',
    generateButton: 'Buat paket prompt',
    copyButton: 'Salin semua prompt',
    exportButton: 'Ekspor markdown',
    generatedTitle: 'Prompt yang dihasilkan',
    generatedDescription: 'Salin prompt ini ke ChatGPT, Claude, Gemini, atau LLM lain.',
    emptyState: 'Buat prompt untuk melihat instruksi ringkasan, poin penting, pertanyaan belajar, kartu belajar, atau catatan literatur di sini.',
    positioningTitle: 'Posisi MVP ini',
    positioningBullets: [
      'Alur: tempel teks yang disalin dari PDF atau materi belajar, lalu buat prompt.',
      'Fitur inti: tanpa backend, tanpa upload, tanpa OCR, hanya generator paket prompt dengan copy/export.',
      'Loop feedback: impresi GSC + event interaksi + rasio salin pengguna.',
    ],
    faqTitle: 'FAQ',
    relatedPagesTitle: 'Halaman terkait',
  },
  'pt-BR': {
    keywordLabel: 'Palavra-chave alvo',
    intentLabel: 'Intenção do usuário',
    validationEventsLabel: 'Eventos de validação',
    validationEventsValue: 'Geração de prompts, cópia, exportação em markdown, cliques nos exemplos e troca de idioma.',
    toolTitle: 'Cole o texto e gere um pacote de prompts',
    toolDescription: 'Ferramenta logo acima da dobra. Fluxo só com texto colado. Sem fingir upload de PDF.',
    switcherLabel: 'Páginas de idioma',
    sourceTextLabel: 'Texto-fonte colado',
    sourceTextPlaceholder: 'Cole o texto copiado de um PDF, artigo acadêmico, nota de aula ou trecho de TCC.',
    documentTypeLabel: 'Tipo de documento',
    outputLanguageLabel: 'Idioma de saída',
    toneLabel: 'Tom',
    outputGoalsLabel: 'Objetivos de saída',
    generateButton: 'Gerar pacote de prompts',
    copyButton: 'Copiar todos os prompts',
    exportButton: 'Exportar markdown',
    generatedTitle: 'Prompts gerados',
    generatedDescription: 'Copie estes prompts para ChatGPT, Claude, Gemini ou outro LLM.',
    emptyState: 'Gere prompts para ver aqui instruções de resumo, tópicos principais, perguntas de revisão, cartões de estudo ou notas de literatura.',
    positioningTitle: 'Como este MVP está posicionado',
    positioningBullets: [
      'Fluxo: cole o texto copiado de um PDF ou material de estudo e depois gere os prompts.',
      'Função principal: sem backend, sem upload, sem OCR, apenas geração de pacote de prompts com copiar/exportar.',
      'Ciclo de feedback: impressões no GSC + eventos de interação + taxa de cópia.',
    ],
    faqTitle: 'Perguntas frequentes',
    relatedPagesTitle: 'Páginas relacionadas',
  },
}
