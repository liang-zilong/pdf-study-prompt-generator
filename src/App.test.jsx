import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

function renderRoute(route) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  )
}

describe('PDF study prompt generator routes', () => {
  it('renders the Indonesia page with localized tool shell copy', () => {
    renderRoute('/id/ringkas-pdf-ai')

    expect(screen.getByRole('heading', { name: /ringkas teks pdf dengan ai dalam bahasa indonesia/i })).toBeInTheDocument()
    expect(screen.getByText(/tempel teks dan buat paket prompt/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/jenis dokumen/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /buat paket prompt/i })).toBeInTheDocument()
  })

  it('generates prompts and records analytics events', async () => {
    const user = userEvent.setup()
    renderRoute('/tools/pdf-study-prompt-generator')

    await user.type(screen.getByTestId('source-text'), 'Pasted lecture notes about photosynthesis and ATP')
    await user.click(screen.getByRole('button', { name: /generate prompt pack/i }))

    expect(screen.getByRole('heading', { level: 3, name: /^Summary$/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: /^Key points$/i })).toBeInTheDocument()
    expect(window.__lastAnalyticsEvent).toMatchObject({ eventName: 'generate_prompt' })
  })

  it('keeps generated, copied, and exported content aligned with the latest textarea input across EN / ID / PT-BR', async () => {
    const routes = [
      {
        route: '/tools/pdf-study-prompt-generator',
        generateLabel: /generate prompt pack/i,
        copyLabel: /copy all prompts/i,
        exportLabel: /export markdown/i,
        oldText: 'Old English lecture snippet about mitochondria.',
        newText: 'Fresh English lecture snippet about enzymes and ATP yield.',
      },
      {
        route: '/id/ringkas-pdf-ai',
        generateLabel: /buat paket prompt/i,
        copyLabel: /salin semua prompt/i,
        exportLabel: /ekspor markdown/i,
        oldText: 'Teks lama tentang teori komunikasi massa.',
        newText: 'Teks terbaru tentang inflasi inti, suku bunga acuan, dan dampaknya.',
      },
      {
        route: '/pt-br/resumir-pdf-com-ia',
        generateLabel: /gerar pacote de prompts/i,
        copyLabel: /copiar todos os prompts/i,
        exportLabel: /exportar markdown/i,
        oldText: 'Texto antigo sobre políticas públicas locais.',
        newText: 'Texto atualizado sobre saúde coletiva, metodologia e resultados do estudo.',
      },
    ]

    for (const testCase of routes) {
      const user = userEvent.setup()
      vi.clearAllMocks()
      const clipboardSpy = vi.spyOn(navigator.clipboard, 'writeText')

      const { unmount } = renderRoute(testCase.route)
      const textarea = screen.getByTestId('source-text')

      await user.clear(textarea)
      await user.type(textarea, testCase.oldText)
      await user.click(screen.getByRole('button', { name: testCase.generateLabel }))

      await user.clear(textarea)
      await user.type(textarea, testCase.newText)
      await user.click(screen.getByRole('button', { name: testCase.generateLabel }))

      expect(await screen.findByText(testCase.newText)).toBeInTheDocument()
      expect(screen.queryByText(testCase.oldText)).not.toBeInTheDocument()

      await user.click(screen.getByRole('button', { name: testCase.copyLabel }))
      const lastCopied = clipboardSpy.mock.calls.at(-1)?.[0] ?? ''
      expect(lastCopied).toContain(testCase.newText)
      expect(lastCopied).not.toContain(testCase.oldText)

      await user.click(screen.getByRole('button', { name: testCase.exportLabel }))
      expect(URL.createObjectURL).toHaveBeenCalled()
      expect(HTMLAnchorElement.prototype.click).toHaveBeenCalled()

      unmount()
    }
  })

  it('restores route-specific local storage state after remount', async () => {
    const user = userEvent.setup()
    const route = '/pt-br/resumir-pdf-com-ia'
    const { unmount } = renderRoute(route)

    await user.type(screen.getByTestId('source-text'), 'Texto acadêmico sobre saúde pública e metodologia qualitativa')
    await user.selectOptions(screen.getByLabelText(/tom/i), 'academic')

    unmount()
    renderRoute(route)

    await waitFor(() => {
      expect(screen.getByDisplayValue(/texto acadêmico sobre saúde pública/i)).toBeInTheDocument()
    })
    expect(screen.getByLabelText(/tom/i)).toHaveValue('academic')
  })

  it('updates page metadata by route', async () => {
    renderRoute('/pt-br/resumir-pdf-com-ia')

    await waitFor(() => {
      expect(document.title).toMatch(/Resumir PDF com IA em Português/i)
    })

    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      expect.stringMatching(/Cole o texto do PDF/i),
    )
  })

  it('exports markdown when prompts exist', async () => {
    const user = userEvent.setup()
    renderRoute('/tools/pdf-study-prompt-generator')

    await user.click(screen.getByRole('button', { name: /lecture notes/i }))
    await user.click(screen.getByRole('button', { name: /generate prompt pack/i }))
    await user.click(screen.getByRole('button', { name: /export markdown/i }))

    expect(URL.createObjectURL).toHaveBeenCalled()
    expect(HTMLAnchorElement.prototype.click).toHaveBeenCalled()
    expect(window.__lastAnalyticsEvent).toMatchObject({ eventName: 'export_markdown' })
  })

  it('restores the intended route from the GitHub Pages fallback redirect store', async () => {
    window.sessionStorage.setItem('redirect', '/pdf-study-prompt-generator/id/ringkas-pdf-ai')

    renderRoute('/missing-route')

    expect(await screen.findByRole('heading', { name: /ringkas teks pdf dengan ai dalam bahasa indonesia/i })).toBeInTheDocument()
    expect(window.sessionStorage.getItem('redirect')).toBeNull()
  })

  it('switches to PT-BR with localized defaults and no English prompt residue', async () => {
    const user = userEvent.setup()
    renderRoute('/tools/pdf-study-prompt-generator')

    await user.click(screen.getByRole('button', { name: /lecture notes/i }))
    await user.click(screen.getByRole('button', { name: /generate prompt pack/i }))
    expect(screen.getAllByText(/you are an academic study assistant writing in english/i).length).toBeGreaterThan(0)

    await user.click(screen.getByRole('button', { name: 'Português do Brasil' }))

    expect(await screen.findByRole('heading', { name: /resumir texto de pdf com ia em português/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/idioma de saída/i)).toHaveValue('pt-BR')
    expect(screen.getByLabelText(/tipo de documento/i)).toHaveValue('lecture-notes')
    expect(screen.queryByText(/you are an academic study assistant writing in english/i)).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /notas de aula/i }))
    await user.click(screen.getByRole('button', { name: /gerar pacote de prompts/i }))

    expect(screen.getAllByText(/você é um assistente acadêmico de estudos que escreve em português do brasil/i).length).toBeGreaterThan(0)
    expect(screen.getByRole('heading', { level: 3, name: /^Resumo$/i })).toBeInTheDocument()
    expect(window.__lastAnalyticsEvent).toMatchObject({ eventName: 'generate_prompt' })
  })

  it('cleans the most visible mixed-language copy on the PT-BR route', () => {
    renderRoute('/pt-br/resumir-pdf-com-ia')

    expect(screen.getAllByText(/palavra-chave alvo: resumir pdf com ia/i)).toHaveLength(2)
    expect(screen.getByText(/geração de prompts, cópia, exportação em markdown/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Inglês' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Indonésio' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /versão em inglês/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /versão em indonésio/i })).toBeInTheDocument()
    expect(screen.queryByText(/Target keyword/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/generate_prompt, copy_output, export_markdown/i)).not.toBeInTheDocument()
  })

  it('tracks language switch navigation', async () => {
    const user = userEvent.setup()
    renderRoute('/tools/pdf-study-prompt-generator')

    await user.click(screen.getByRole('button', { name: 'Bahasa Indonesia' }))

    expect(screen.getByRole('heading', { name: /ringkas teks pdf dengan ai dalam bahasa indonesia/i })).toBeInTheDocument()
    expect(window.__lastAnalyticsEvent).toMatchObject({ eventName: 'language_switch' })
  })
})
