export function buildSchema(page) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: page.heroTitle,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      inLanguage: page.schemaLanguage,
      description: page.description,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Paste text from PDF or study materials',
        'Generate summary prompts',
        'Generate review question prompts',
        'Generate flashcard prompts',
        'Copy or export markdown prompt pack',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    },
  ]
}
