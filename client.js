window.__ModuleLoader__.load({
  id: 'dsh-cot-translator',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const NS = 'cotTranslator'
    const ROW_ID = 'cot-translator'
    const BUNDLE_KEY = 'dsh-cot-translator'
    const SERVICE_KEY = 'cotTranslator'
    const TARGET_LANGUAGE_PATTERN = /^(?:auto|[a-zA-Z]{2,8}(?:-[a-zA-Z0-9]{1,8})*)$/

    const EN = {
      translate: 'Translate',
      viewOriginal: 'View original',
      translateLongPressHint: 'Click to translate; hold to translate with the current conversation model',
      viewOriginalLongPressHint: 'Click to view original; hold to translate with the current conversation model',
      summaryLongPressHint: 'Click to summarize; hold to summarize with the current conversation model',
      conversationModelUnavailable: 'The current conversation model is unavailable.',
      conversationModelNoText: 'The current conversation model returned no text.',
      conversationModelOutputLimit: 'The current conversation model reached its output limit before finishing.',
      conversationModelTimeout: 'Current conversation model timed out after {seconds} seconds.',
      conversationModelFailed: 'Current conversation model request failed: {detail}',
      summarizing: 'Summarizing…',
      summarize: 'Summary',
      summaryFailed: 'Summary failed',
      translating: 'Translating…',
      failed: 'Translation failed',
      retry: 'Retry',
      startFailed: 'Could not start translation.',
      errTimeout: 'Translation timed out after {seconds} seconds.',
      errOpenAiUnreachable: 'Could not reach the OpenAI-compatible service. Check that Ollama or the compatible server is running, and verify the base URL and network.',
      errOpenAiOutputLimit: 'The OpenAI-compatible service reached its output limit before finishing the translation. Try a shorter fragment or raise the model output limit.',
      errSettingsChanged: 'Translation settings changed. Click Translate again.',
      errProviderChanged: 'The translation / summary provider changed. Click Translate again.',
      errTargetChanged: 'The target language changed. Click Translate again.',
      errChooseTarget: 'Choose a target language before translating.',
      errEmptyTranslation: 'The translation service returned an empty translation.',
      errSummaryUnavailable: 'Summary is only available with the OpenAI-compatible provider or the current conversation model.',
      errSummaryEmpty: 'The summary model returned an empty summary.',
      errSummaryOutputLimit: 'The summary model reached its output limit before finishing. Try again or shorten the reasoning.',
      errSummaryTimeout: 'Summary timed out after {seconds} seconds.',
      errOpenAiNoTranslation: 'The OpenAI-compatible service returned no translation.',
      errBadBaseUrl: 'The OpenAI-compatible base URL is invalid. Use an http:// or https:// address without a username, password, or fragment.',
      errBingHttp: 'Bing translation failed (HTTP {status}).',
      errMyMemoryHttp: 'MyMemory translation failed (HTTP {status}).',
      copy: 'Copy',
      copied: 'Copied',
      codeTitle: 'Code block',
      wrap: 'Wrap lines',
      unwrap: 'Unwrap lines',
      footnotes: 'Footnotes',
      settingsLoading: 'Loading translation settings…',
      settingsUnavailable: 'Translation settings are unavailable in this profile.',
      readOnly: 'This deployment stores settings read-only.',
      provider: 'Translation / summary provider',
      providerBing: 'Bing (free)',
      providerMyMemory: 'MyMemory (free)',
      providerOpenai: 'OpenAI-compatible',
      providerConversation: 'Current conversation model',
      targetLanguage: 'Target language',
      openaiSection: 'OpenAI-compatible service',
      openaiBaseUrl: 'Base URL',
      openaiModel: 'Model',
      openaiApiKey: 'API key (optional)',
      clearKey: 'Clear key',
      invalidLanguage: 'Enter auto or a language code such as zh, en, or ja.',
      invalidBaseUrl: 'Enter a valid http:// or https:// URL.',
      invalidModel: 'Enter a model name.',
      saveFailed: 'The setting could not be saved.',
      saving: 'Saving…',
      saved: 'Saved',
    }

    const ZH = {
      translate: '翻译',
      viewOriginal: '查看原文',
      translateLongPressHint: '点击翻译；长按使用当前对话模型翻译',
      viewOriginalLongPressHint: '点击查看原文；长按使用当前对话模型翻译',
      summaryLongPressHint: '点击摘要；长按使用当前对话模型摘要',
      conversationModelUnavailable: '当前对话模型不可用。',
      conversationModelNoText: '当前对话模型未返回文本。',
      conversationModelOutputLimit: '当前对话模型达到输出长度上限，未能完成。',
      conversationModelTimeout: '当前对话模型超时（已等待 {seconds} 秒）。',
      conversationModelFailed: '当前对话模型请求失败：{detail}',
      summarizing: '摘要中…',
      summarize: '摘要',
      summaryFailed: '摘要失败',
      translating: '翻译中…',
      failed: '翻译失败',
      retry: '重试',
      startFailed: '无法开始翻译。',
      errTimeout: '翻译超时（已等待 {seconds} 秒）。',
      errOpenAiUnreachable: '无法连接 OpenAI 兼容服务。请确认 Ollama 或兼容服务已启动，并检查 Base URL 和网络。',
      errOpenAiOutputLimit: 'OpenAI 兼容服务达到输出长度上限，未能完成翻译。请尝试更短的分段或提高模型输出上限。',
      errSettingsChanged: '翻译设置已变更，请重新点击「翻译」或「重试」。',
      errProviderChanged: '翻译 / 摘要提供商已变更，请重新点击「翻译」。',
      errTargetChanged: '目标语言已变更，请重新点击「翻译」。',
      errChooseTarget: '请先选择目标语言。',
      errEmptyTranslation: '翻译服务返回了空译文。',
      errSummaryUnavailable: '摘要仅在 OpenAI 兼容服务或当前对话大模型下可用。',
      errSummaryEmpty: '摘要模型返回了空摘要。',
      errSummaryOutputLimit: '摘要模型达到输出长度上限，未能完成。请重试或缩短思维链。',
      errSummaryTimeout: '摘要超时（已等待 {seconds} 秒）。',
      errOpenAiNoTranslation: 'OpenAI 兼容服务未返回译文。',
      errBadBaseUrl: 'OpenAI 兼容 Base URL 无效。请填写 http:// 或 https:// 地址，且不要包含用户名、密码或片段。',
      errBingHttp: 'Bing 翻译失败（HTTP {status}）。',
      errMyMemoryHttp: 'MyMemory 翻译失败（HTTP {status}）。',
      copy: '复制',
      copied: '已复制',
      codeTitle: '代码块',
      wrap: '自动换行',
      unwrap: '不换行',
      footnotes: '脚注',
      settingsLoading: '正在读取翻译设置…',
      settingsUnavailable: '当前配置中无法使用翻译设置。',
      readOnly: '当前部署的设置为只读。',
      provider: '翻译 / 摘要提供商',
      providerBing: 'Bing（免费）',
      providerMyMemory: 'MyMemory（免费）',
      providerOpenai: 'OpenAI 兼容',
      providerConversation: '当前对话大模型',
      targetLanguage: '目标语言',
      openaiSection: 'OpenAI 兼容服务',
      openaiBaseUrl: 'Base URL',
      openaiModel: '模型',
      openaiApiKey: 'API Key（可选）',
      clearKey: '清除 Key',
      invalidLanguage: '请输入 auto 或 zh、en、ja 这样的语言代码。',
      invalidBaseUrl: '请输入有效的 http:// 或 https:// 地址。',
      invalidModel: '请输入模型名称。',
      saveFailed: '设置未能保存。',
      saving: '保存中…',
      saved: '已保存',
    }

    const CSS = [
      '.cot-root{display:flex;flex-direction:column;min-width:0}',
      '.cot-bar{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-height:28px;margin-bottom:4px}',
      '.cot-toggle,.cot-retry{appearance:none;border:1px solid var(--dsw-alias-border-l1);border-radius:var(--dsw-radius-md);background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;line-height:18px;padding:3px 8px;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}',
      '.cot-toggle:hover:not(:disabled),.cot-retry:hover:not(:disabled){background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}',
      '.cot-toggle:focus-visible,.cot-retry:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}',
      '.cot-toggle:disabled,.cot-retry:disabled{opacity:.55;cursor:default}',
      '.cot-status{display:inline-flex;align-items:center;gap:4px;min-width:0;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}',
      '.cot-error{color:var(--dsw-alias-state-error-primary)}',
      '.cot-bar .cot-error,.cot-settings .cot-error{margin:0;font-size:12px;line-height:18px;overflow-wrap:anywhere}',
      '.cot-bottom{display:flex;align-items:center;gap:6px;margin-top:4px}',
      '.cot-error-detail{color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}',
      '.cot-spin{display:inline-block;box-sizing:border-box;flex:none;width:12px;height:12px;border:2px solid var(--dsw-alias-border-l2);border-top-color:var(--dsw-alias-brand-primary);border-radius:50%;animation:cot-spin .8s linear infinite}',
      '@keyframes cot-spin{to{transform:rotate(360deg)}}',
      '.cot-plain{white-space:pre-wrap;overflow-wrap:anywhere}',
      '@media (prefers-reduced-motion:reduce){.cot-spin{animation:none}}',
      '.cot-settings{display:flex;flex-direction:column;gap:12px;min-width:0;color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px}',
      '.cot-notice{margin:0;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}',
      '.cot-warning{color:var(--dsw-alias-state-warn-primary)}',
      '.cot-section-title{margin:8px 0 0;padding:0;font-size:13px;font-weight:600;line-height:20px;color:var(--dsw-alias-label-primary)}',
      '.cot-field{display:flex;flex-direction:column;gap:4px;min-width:0}',
      '.cot-field label{color:var(--dsw-alias-label-primary);font-size:13px;font-weight:500}',
      '.cot-input-row{display:flex;gap:6px;min-width:0;align-items:center}',
      '.cot-input,.cot-select{box-sizing:border-box;width:100%;min-width:0;min-height:32px;border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;padding:0 8px}',
      '.cot-input-row .cot-input{flex:1 1 auto;width:auto}',
      '.cot-select{cursor:pointer}',
      '.cot-input:focus-visible,.cot-select:focus-visible,.cot-clear:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}',
      '.cot-input:disabled,.cot-select:disabled,.cot-clear:disabled{opacity:.6;cursor:default}',
      '.cot-clear{flex:none;min-height:32px;padding:0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:var(--dsw-radius-md);background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;line-height:18px;cursor:pointer}',
      '.cot-clear:hover:not(:disabled){background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}',
      '.cot-hint{margin:0;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;overflow-wrap:anywhere}',
      '.cot-meta{margin:0;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}',
      '.cot-saved{color:var(--dsw-alias-state-success-primary)}',
    ].join('')

    function messageOf(error, fallback) {
      if (error !== null && typeof error === 'object' && typeof error.message === 'string' && error.message.trim() !== '') {
        return error.message.slice(0, 600)
      }
      return fallback
    }

    function localizeErrorMessage(message, t) {
      if (typeof message !== 'string' || message === '') return ''
      const fill = (key, values) => {
        let text = t(key)
        for (const [name, value] of Object.entries(values)) text = text.split(`{${name}}`).join(String(value))
        return text
      }
      let match = /^Translation timed out after (\d+) seconds\.$/.exec(message)
      if (match !== null) return fill('errTimeout', { seconds: match[1] })
      if (/^The OpenAI-compatible service refused the connection\./.test(message)
        || /^Could not reach The OpenAI-compatible service\./.test(message)
        || /^The OpenAI-compatible service timed out while connecting\./.test(message)) {
        return t('errOpenAiUnreachable')
      }
      if (/^The OpenAI-compatible service reached its output limit before finishing/.test(message)) {
        return t('errOpenAiOutputLimit')
      }
      if (message === 'Translation settings changed. Try again.') return t('errSettingsChanged')
      if (message === 'The selected translation provider changed. Try again.') return t('errProviderChanged')
      if (message === 'The target language changed. Try again.') return t('errTargetChanged')
      if (message === 'Choose a target language before translating.') return t('errChooseTarget')
      if (message === 'The translation service returned an empty translation.') return t('errEmptyTranslation')
      match = /^Summary timed out after (\d+) seconds\.$/.exec(message)
      if (match !== null) return fill('errSummaryTimeout', { seconds: match[1] })
      if (message === 'Summary is only available with the OpenAI-compatible provider.'
        || message === 'Summary is only available with the OpenAI-compatible provider or the current conversation model.') {
        return t('errSummaryUnavailable')
      }
      if (message === 'The summary model returned an empty summary.') return t('errSummaryEmpty')
      if (/^The summary model reached its output limit/.test(message)) return t('errSummaryOutputLimit')
      if (message === 'Summary failed.') return t('summaryFailed')
      match = /^Current conversation model timed out after (\d+) seconds\.$/.exec(message)
      if (match !== null) return fill('conversationModelTimeout', { seconds: match[1] })
      if (message === 'The current conversation model is unavailable.') return t('conversationModelUnavailable')
      if (message === 'The current conversation model returned no text.') return t('conversationModelNoText')
      if (/^The current conversation model reached its output limit/.test(message)) {
        return t('conversationModelOutputLimit')
      }
      match = /^Current conversation model request failed: ([\s\S]+)$/.exec(message)
      if (match !== null) return fill('conversationModelFailed', { detail: match[1] })
      if (/^The OpenAI-compatible service returned no translation/.test(message)) return t('errOpenAiNoTranslation')
      if (/^The OpenAI-compatible base URL /.test(message)) return t('errBadBaseUrl')
      match = /^Bing translation failed \(HTTP (\d+)\)\.$/.exec(message)
      if (match !== null) return fill('errBingHttp', { status: match[1] })
      match = /^MyMemory translation failed \(HTTP (\d+)\)\.$/.exec(message)
      if (match !== null) return fill('errMyMemoryHttp', { status: match[1] })
      return message
    }

    function createRemoteContribution() {
      const codec = (typeSymbol) => ({
        mode: 'strict',
        typeSymbol,
        create: () => ({ parse: (value) => value }),
      })
      return {
        package: BUNDLE_KEY,
        descriptors: [
          {
            id: `${BUNDLE_KEY}#${SERVICE_KEY}/limits`,
            service: SERVICE_KEY,
            namespace: SERVICE_KEY,
            method: 'limits',
            description: 'Read the accepted translation preferences and request limit.',
            invocation: { kind: 'direct' },
            parameters: [],
            cancellation: { parameter: 'signal' },
            result: codec(`${BUNDLE_KEY}#LimitsResult`),
          },
          {
            id: `${BUNDLE_KEY}#${SERVICE_KEY}/translate`,
            service: SERVICE_KEY,
            namespace: SERVICE_KEY,
            method: 'translate',
            description: 'Translate one reasoning fragment with the selected provider.',
            invocation: { kind: 'direct' },
            parameters: [
              {
                name: 'request',
                wire: 'request',
                source: 'json',
                codec: codec(`${BUNDLE_KEY}#TranslateRequest`),
              },
            ],
            cancellation: { parameter: 'signal' },
            result: codec(`${BUNDLE_KEY}#TranslateResult`),
          },
          {
            id: `${BUNDLE_KEY}#${SERVICE_KEY}/summarize`,
            service: SERVICE_KEY,
            namespace: SERVICE_KEY,
            method: 'summarize',
            description: 'Summarize reasoning in Simplified Chinese with the OpenAI-compatible model.',
            invocation: { kind: 'direct' },
            parameters: [
              {
                name: 'request',
                wire: 'request',
                source: 'json',
                codec: codec(`${BUNDLE_KEY}#SummarizeRequest`),
              },
            ],
            cancellation: { parameter: 'signal' },
            result: codec(`${BUNDLE_KEY}#SummarizeResult`),
          },
        ],
      }
    }

    const FAST_CHUNKS = 2
    const FAST_CHUNK_TARGET = 50
    const FAST_CHUNK_MAX = 80
    const NORMAL_CHUNK_TARGET = 400
    const NORMAL_CHUNK_MAX = 480
    const LONG_PRESS_MS = 600
    const SENTENCE_CLOSERS = new Set(['"', "'", ')', ']', '}', '»', '”', '’', '」', '』', '】', '》', '）', '］', '｝'])
    const CJK_TERMINATORS = new Set(['。', '！', '？', '…'])
    const SOFT_BREAKS = new Set([' ', '\t', '\n', '\r', ',', ';', ':', '，', '；', '：', '、', '-', '—'])

    function lineEndAt(text, from) {
      let cursor = from
      while (cursor < text.length && text[cursor] !== '\n' && text[cursor] !== '\r') cursor += 1
      return cursor
    }

    function nextLineStart(text, lineEnd) {
      if (lineEnd >= text.length) return text.length
      if (text[lineEnd] === '\r' && text[lineEnd + 1] === '\n') return lineEnd + 2
      return lineEnd + 1
    }

    /** Read a fence after optional list indentation or blockquote markers. */
    function readFenceToken(line) {
      let cursor = 0
      while (cursor < line.length) {
        const char = line[cursor]
        if (char === ' ' || char === '\t') {
          cursor += 1
          continue
        }
        if (char === '>') {
          cursor += 1
          if (line[cursor] === ' ') cursor += 1
          continue
        }
        break
      }
      const char = line[cursor]
      if (char !== '`' && char !== '~') return null
      let length = 0
      while (line[cursor + length] === char) length += 1
      if (length < 3) return null
      return { char, length, rest: line.slice(cursor + length) }
    }

    /** Split on Markdown fences and inline code so code bytes are never translated. */
    function splitCodeParts(text) {
      const parts = []
      let plainStart = 0
      let index = 0
      while (index < text.length) {
        if (index === 0 || text[index - 1] === '\n' || text[index - 1] === '\r') {
          const lineEnd = lineEndAt(text, index)
          const fence = readFenceToken(text.slice(index, lineEnd))
          if (fence !== null) {
            if (index > plainStart) parts.push({ text: text.slice(plainStart, index), code: false })
            let search = nextLineStart(text, lineEnd)
            let end = text.length
            while (search < text.length) {
              const closeLineEnd = lineEndAt(text, search)
              const token = readFenceToken(text.slice(search, closeLineEnd))
              if (token !== null
                && token.char === fence.char
                && token.length >= fence.length
                && /^[ \t]*$/.test(token.rest)) {
                end = nextLineStart(text, closeLineEnd)
                break
              }
              if (closeLineEnd >= text.length) break
              search = nextLineStart(text, closeLineEnd)
            }
            parts.push({ text: text.slice(index, end), code: true })
            index = end
            plainStart = end
            continue
          }
        }
        if (text[index] === '`') {
          let length = 0
          while (text[index + length] === '`') length += 1
          let cursor = index + length
          let close = -1
          while (cursor < text.length) {
            if (text[cursor] === '`') {
              let run = 0
              while (text[cursor + run] === '`') run += 1
              if (run === length) {
                close = cursor
                break
              }
              cursor += run
            } else {
              cursor += 1
            }
          }
          if (index > plainStart) parts.push({ text: text.slice(plainStart, index), code: false })
          if (close === -1) {
            parts.push({ text: text.slice(index), code: true })
            plainStart = text.length
            index = text.length
            break
          }
          const end = close + length
          parts.push({ text: text.slice(index, end), code: true })
          index = end
          plainStart = end
          continue
        }
        index += 1
      }
      if (plainStart < text.length) parts.push({ text: text.slice(plainStart), code: false })
      return parts
    }

    /** Sentence/line units that keep every original character. */
    function splitSentenceUnits(text, streaming) {
      const units = []
      const length = text.length
      let start = 0
      let index = 0
      const consumeWhitespace = (from) => {
        let cursor = from
        while (cursor < length && /\s/.test(text[cursor])) cursor += 1
        return cursor
      }
      while (index < length) {
        const char = text[index]
        if (char === '\n' || char === '\r') {
          const end = consumeWhitespace(index + 1)
          units.push({ text: text.slice(start, end), strong: true })
          index = end
          start = end
          continue
        }
        const cjk = CJK_TERMINATORS.has(char)
        const ascii = char === '.' || char === '!' || char === '?'
        if (!cjk && !ascii) {
          index += 1
          continue
        }
        let cursor = index + 1
        if (cjk) {
          while (cursor < length && (CJK_TERMINATORS.has(text[cursor]) || text[cursor] === '.' || text[cursor] === '!' || text[cursor] === '?')) cursor += 1
        } else if (char === '.') {
          while (cursor < length && text[cursor] === '.') cursor += 1
        } else {
          while (cursor < length && (text[cursor] === '!' || text[cursor] === '?')) cursor += 1
        }
        while (cursor < length && SENTENCE_CLOSERS.has(text[cursor])) cursor += 1
        let boundary = cjk || char === '!' || char === '?'
        if (char === '.' && !cjk) boundary = cursor >= length || /\s/.test(text[cursor])
        if (boundary) {
          if (streaming && cursor >= length) {
            index = cursor > index ? cursor : index + 1
            continue
          }
          const end = consumeWhitespace(cursor)
          units.push({ text: text.slice(start, end), strong: true })
          index = end
          start = end
          continue
        }
        index = cursor > index ? cursor : index + 1
      }
      if (start < length) units.push({ text: text.slice(start), strong: false })
      return units
    }

    function findSoftCut(text, maxChars) {
      const lowest = Math.max(1, Math.floor(maxChars / 2))
      for (let index = maxChars; index >= lowest; index -= 1) {
        if (SOFT_BREAKS.has(text.charAt(index - 1))) return index
      }
      return -1
    }

    /** Pick a whitespace/punctuation-friendly cut that does not split a surrogate pair. */
    function chooseCut(text, maxChars) {
      const soft = findSoftCut(text, maxChars)
      if (soft > 0) return soft
      let cut = maxChars
      if (cut > 1 && /[\uD800-\uDBFF]/.test(text.charAt(cut - 1)) && /[\uDC00-\uDFFF]/.test(text.charAt(cut))) cut -= 1
      if (cut > 1 && text.charAt(cut - 1) === '\r' && text.charAt(cut) === '\n') cut -= 1
      return Math.max(1, cut)
    }

    function chunkTextSegment(text, state, runningFinal, maxTextChars) {
      const fastMax = Math.max(1, Math.min(FAST_CHUNK_MAX, maxTextChars))
      const fastTarget = Math.min(FAST_CHUNK_TARGET, fastMax)
      const normalMax = Math.max(1, Math.min(NORMAL_CHUNK_MAX, maxTextChars))
      const normalTarget = Math.min(NORMAL_CHUNK_TARGET, normalMax)
      const limits = () => state.fastRemaining > 0
        ? { target: fastTarget, max: fastMax }
        : { target: normalTarget, max: normalMax }
      const units = splitSentenceUnits(text, runningFinal)
      let tail = ''
      let completeUnits = units
      if (runningFinal && units.length > 0 && units[units.length - 1].strong === false) {
        tail = units[units.length - 1].text
        completeUnits = units.slice(0, -1)
      }
      const chunks = []
      let current = ''
      const flush = () => {
        if (current === '') return
        chunks.push({ text: current, complete: true, translatable: true })
        current = ''
        if (state.fastRemaining > 0) state.fastRemaining -= 1
      }
      const append = (piece) => {
        let profile = limits()
        if (current !== '' && current.length + piece.length > profile.max) flush()
        current += piece
        profile = limits()
        if (current.length >= profile.target) flush()
      }
      const appendUnit = (unitText) => {
        let rest = unitText
        while (rest !== '') {
          const { max } = limits()
          if (rest.length <= max) {
            append(rest)
            return
          }
          const cut = chooseCut(rest, max)
          append(rest.slice(0, cut))
          rest = rest.slice(cut)
        }
      }
      for (const unit of completeUnits) appendUnit(unit.text)
      if (runningFinal) {
        const left = current + tail
        current = ''
        if (left !== '') chunks.push({ text: left, complete: false, translatable: true })
      } else {
        flush()
      }
      return chunks
    }

    /** Build progressive, whitespace-preserving, code-safe reasoning fragments. */
    function reasoningFragments(text, running, maxTextChars) {
      const result = []
      const parts = splitCodeParts(text)
      const state = { fastRemaining: FAST_CHUNKS }
      for (let index = 0; index < parts.length; index += 1) {
        const part = parts[index]
        if (part.text === '') continue
        if (part.code) {
          result.push({ text: part.text, complete: true, translatable: false })
          continue
        }
        if (part.text.trim() === '') {
          result.push({ text: part.text, complete: true, translatable: false })
          continue
        }
        const runningFinal = running === true && index === parts.length - 1
        const chunks = chunkTextSegment(part.text, state, runningFinal, maxTextChars)
        for (const chunk of chunks) result.push(chunk)
      }
      return result
    }

    function trimOuterWhitespace(text) {
      const leading = text.match(/^\s*/)[0]
      const trailing = text.match(/\s*$/)[0]
      return { leading, core: text.slice(leading.length, text.length - trailing.length), trailing }
    }

    function noProjection() {
      return undefined
    }

    /** Route of the current conversation's selected model, when the session exposes it. */
    function conversationRouteFromProjection(projection) {
      if (projection === null || typeof projection !== 'object') return null
      const selected = projection.next ?? projection.lastUsed
      if (selected === null || typeof selected !== 'object') return null
      if (typeof selected.provider !== 'string' || selected.provider.trim() === '') return null
      if (typeof selected.model !== 'string' || selected.model.trim() === '') return null
      return { provider: selected.provider, model: selected.model }
    }

    function sameConversationRoute(left, right) {
      if (left === undefined || left === null) return right === undefined || right === null
      if (right === undefined || right === null) return false
      return left.provider === right.provider && left.model === right.model
    }

    /**
     * Turn a button into a click + press-and-hold control. The click that follows
     * a completed long press is consumed so one gesture triggers one action.
     */
    function useLongPress(options) {
      const { onClick, onLongPress, disabled, delay } = options
      const timerRef = React.useRef(null)
      const firedRef = React.useRef(false)
      const clear = React.useCallback(() => {
        if (timerRef.current !== null) {
          clearTimeout(timerRef.current)
          timerRef.current = null
        }
      }, [])
      React.useEffect(() => clear, [clear])
      React.useEffect(() => {
        if (disabled === true) clear()
      }, [disabled, clear])
      return {
        onPointerDown(event) {
          if (disabled === true) return
          if (event !== null && event !== undefined && typeof event.button === 'number' && event.button !== 0) return
          clear()
          firedRef.current = false
          timerRef.current = setTimeout(() => {
            timerRef.current = null
            firedRef.current = true
            if (typeof onLongPress === 'function') onLongPress()
          }, delay ?? LONG_PRESS_MS)
        },
        onPointerUp: clear,
        onPointerLeave: clear,
        onPointerCancel: clear,
        onKeyDown(event) {
          if (event?.key === 'Enter' || event?.key === ' ') firedRef.current = false
        },
        onClick(event) {
          if (firedRef.current === true) {
            firedRef.current = false
            if (event !== null && event !== undefined && typeof event.preventDefault === 'function') {
              event.preventDefault()
            }
            return
          }
          if (disabled === true) return
          if (typeof onClick === 'function') onClick(event)
        },
        onContextMenu(event) {
          if (event !== null && event !== undefined && typeof event.preventDefault === 'function') {
            event.preventDefault()
          }
        },
      }
    }

    /** One disclosure's lazy translation controller. */
    class ReasoningTranslation {
      constructor(options) {
        this.selection = options.selection
        this.maxTextChars = options.maxTextChars
        this.translate = options.translate
        this.publish = options.publish
        this.fragments = []
        this.cache = new Map()
        this.active = false
        this.pending = false
        this.failed = false
        this.error = ''
        this.disposed = false
        this.runId = 0
        this.controller = null
      }

      stateText() {
        return this.fragments.map((fragment) => {
          if (fragment.translatable && fragment.complete) {
            const { leading, core, trailing } = trimOuterWhitespace(fragment.text)
            const translated = this.cache.get(core)
            if (translated !== undefined) return leading + translated + trailing
          }
          return fragment.text
        }).join('')
      }

      emit() {
        if (this.disposed) return
        this.publish({ text: this.stateText(), pending: this.pending, failed: this.failed, error: this.error })
      }

      update(text, running) {
        if (this.disposed) return
        this.fragments = reasoningFragments(text, running, this.maxTextChars)
        this.emit()
        if (this.active) void this.run()
      }

      setActive(active) {
        if (this.disposed || this.active === active) return
        this.active = active
        if (!active) {
          this.cancelPending()
          this.emit()
          return
        }
        void this.run()
      }

      cancelPending() {
        this.runId += 1
        this.pending = false
        const controller = this.controller
        this.controller = null
        if (controller !== null) controller.abort()
      }

      retry() {
        if (this.disposed) return
        this.failed = false
        this.error = ''
        this.emit()
        if (this.active) void this.run()
      }

      dispose() {
        if (this.disposed) return
        this.disposed = true
        this.active = false
        this.cancelPending()
      }

      async run() {
        if (this.disposed || !this.active || this.pending || this.failed) return
        const pendingFragment = (fragment) => fragment.translatable
          && fragment.complete
          && fragment.text.trim() !== ''
          && !this.cache.has(trimOuterWhitespace(fragment.text).core)
        const first = this.fragments.find(pendingFragment)
        if (first === undefined) return
        const runId = ++this.runId
        const controller = new AbortController()
        this.controller = controller
        this.pending = true
        this.error = ''
        this.emit()
        try {
          let next = first
          while (next !== undefined) {
            const { core } = trimOuterWhitespace(next.text)
            if (core !== '') {
              const translated = await this.translate(
                { ...this.selection, text: core },
                controller.signal,
              )
              if (this.disposed || runId !== this.runId) return
              if (typeof translated !== 'string' || translated.trim() === '') {
                throw new Error('The translation service returned an empty translation.')
              }
              this.cache.set(core, translated.trim())
              this.emit()
            }
            next = this.fragments.find(pendingFragment)
          }
        } catch (error) {
          if (this.disposed || runId !== this.runId) return
          if (controller.signal.aborted) {
            this.pending = false
            this.emit()
            return
          }
          this.failed = true
          this.error = messageOf(error, 'Translation failed')
        } finally {
          if (this.disposed || runId !== this.runId) return
          this.pending = false
          if (this.controller === controller) this.controller = null
          this.emit()
        }
      }
    }

    function TranslationBody(props) {
      const { t, renderFactorySlot, text, running, useProjection, sessionId, cotLimits, cotTranslate, cotSummarize, cotConfigForm, cotGetLocale } = props
      const sourceText = typeof text === 'string' ? text : ''
      const isRunning = running === true
      const [mode, setMode] = React.useState('original')
      const [selection, setSelection] = React.useState(null)
      const [translation, setTranslation] = React.useState({
        text: sourceText,
        pending: false,
        failed: false,
        error: '',
      })
      const [starting, setStarting] = React.useState(false)
      const [startError, setStartError] = React.useState('')
      const [summaryText, setSummaryText] = React.useState('')
      const [summarySource, setSummarySource] = React.useState('')
      const [summarySettingsKey, setSummarySettingsKey] = React.useState('')
      const [summaryPending, setSummaryPending] = React.useState(false)
      const [summaryFailed, setSummaryFailed] = React.useState(false)
      const [summaryError, setSummaryError] = React.useState('')
      const controllerRef = React.useRef(null)
      const startAbortRef = React.useRef(null)
      const summaryAbortRef = React.useRef(null)
      const summaryRunIdRef = React.useRef(0)
      const summaryRequestRef = React.useRef({ conversation: false, route: null })
      const configSnapshot = useConfigForm(cotConfigForm)
      const readProjection = typeof useProjection === 'function' ? useProjection : noProjection
      const modelSelection = readProjection('modelSelection')
      const conversationRoute = conversationRouteFromProjection(modelSelection)
      const conversationSessionId = typeof sessionId === 'string' && sessionId.trim() !== ''
        ? sessionId
        : undefined

      React.useEffect(() => {
        if (selection === null) return undefined
        const controller = new ReasoningTranslation({
          selection: {
            provider: selection.provider,
            targetLanguage: selection.targetLanguage,
            version: selection.version,
            ...(selection.conversationRoute === undefined ? {} : { conversationRoute: selection.conversationRoute }),
            ...(conversationSessionId === undefined ? {} : { sessionId: conversationSessionId }),
          },
          maxTextChars: selection.maxTextChars,
          translate: cotTranslate,
          publish: setTranslation,
        })
        controllerRef.current = controller
        controller.update(sourceText, isRunning)
        controller.setActive(mode === 'translated')
        return () => {
          controller.dispose()
          controllerRef.current = null
        }
      // Only a new accepted preference snapshot or session identity rebuilds this controller.
      }, [selection, cotTranslate, conversationSessionId])

      React.useEffect(() => {
        controllerRef.current?.update(sourceText, isRunning)
      }, [sourceText, isRunning, selection])

      React.useEffect(() => {
        controllerRef.current?.setActive(mode === 'translated')
      }, [mode, selection])

      React.useEffect(() => () => {
        startAbortRef.current?.abort()
        summaryAbortRef.current?.abort()
        summaryRunIdRef.current += 1
      }, [])

      const configValue = configSnapshot !== null && configSnapshot !== undefined
        && configSnapshot.status === 'ready'
        && configSnapshot.value !== null && typeof configSnapshot.value === 'object'
        ? configSnapshot.value
        : null
      const providerForSummary = configValue !== null && typeof configValue.provider === 'string'
        ? configValue.provider
        : selection?.provider
      const summaryEnabled = (providerForSummary === 'openai' || providerForSummary === 'conversation')
        && typeof cotSummarize === 'function'
      const currentSummaryKey = [
        providerForSummary ?? '',
        configValue?.openaiBaseUrl ?? '',
        configValue?.openaiModel ?? '',
        configSnapshot?.revision ?? '',
      ].join('|')

      const cancelSummary = () => {
        summaryRunIdRef.current += 1
        summaryAbortRef.current?.abort()
        summaryAbortRef.current = null
        setSummaryPending(false)
      }

      const translationSelectionFromLimits = async (abort) => {
        const snapshot = await cotLimits(abort.signal)
        if (abort.signal.aborted) return null
        const preferences = snapshot?.preferences
        if (preferences === null || typeof preferences !== 'object'
          || typeof preferences.provider !== 'string'
          || typeof preferences.targetLanguage !== 'string'
          || typeof snapshot?.maxTextChars !== 'number'
          || typeof snapshot?.version !== 'string'
          || snapshot.version === '') {
          throw new Error(t('startFailed'))
        }
        const locale = typeof cotGetLocale === 'function' ? String(cotGetLocale() || '') : ''
        const targetLanguage = preferences.targetLanguage === 'auto'
          ? (locale || 'en')
          : preferences.targetLanguage
        return {
          provider: preferences.provider,
          targetLanguage,
          maxTextChars: snapshot.maxTextChars,
          version: snapshot.version,
        }
      }

      const beginSummary = async (options = {}) => {
        const conversation = options.conversation === true || providerForSummary === 'conversation'
        const requestedRoute = options.route === undefined || options.route === null
          ? conversationRoute
          : options.route
        const route = conversation ? conversationRouteFromProjection({ next: requestedRoute }) : null
        if (starting || summaryPending || !summaryEnabled) return
        if (sourceText.trim() === '') return
        summaryRequestRef.current = { conversation, route }
        if (conversation && route === null) {
          summaryRunIdRef.current += 1
          summaryAbortRef.current?.abort()
          summaryAbortRef.current = null
          setSummaryPending(false)
          setSummaryFailed(true)
          setSummaryError(t('conversationModelUnavailable'))
          setSummaryText('')
          setSummarySource('')
          setSummarySettingsKey('')
          setMode('summary')
          return
        }
        const cacheKey = conversation
          ? `conversation|${JSON.stringify([route.provider, route.model])}`
          : currentSummaryKey
        if (summaryText !== '' && summarySource === sourceText
          && summarySettingsKey === cacheKey && !summaryFailed) {
          setMode('summary')
          return
        }
        summaryAbortRef.current?.abort()
        const abort = new AbortController()
        summaryAbortRef.current = abort
        const runId = summaryRunIdRef.current + 1
        summaryRunIdRef.current = runId
        setSummaryPending(true)
        setSummaryFailed(false)
        setSummaryError('')
        setSummaryText('')
        setSummarySource('')
        setSummarySettingsKey('')
        setMode('summary')
        try {
          const request = {
            text: sourceText,
            ...(conversationSessionId === undefined ? {} : { sessionId: conversationSessionId }),
            ...(conversation ? { conversationRoute: route } : {}),
          }
          const result = await cotSummarize(request, abort.signal)
          if (abort.signal.aborted || runId !== summaryRunIdRef.current) return
          if (typeof result !== 'string' || result.trim() === '') {
            throw new Error('The summary model returned an empty summary.')
          }
          setSummaryText(result.trim())
          setSummarySource(sourceText)
          setSummarySettingsKey(cacheKey)
        } catch (error) {
          if (abort.signal.aborted || runId !== summaryRunIdRef.current) return
          setSummaryFailed(true)
          setSummaryError(messageOf(error, 'Summary failed.'))
        } finally {
          if (summaryAbortRef.current === abort) summaryAbortRef.current = null
          if (runId === summaryRunIdRef.current) setSummaryPending(false)
        }
      }

      const beginTranslation = async () => {
        if (starting) return
        setStarting(true)
        setStartError('')
        const abort = new AbortController()
        startAbortRef.current = abort
        try {
          const next = await translationSelectionFromLimits(abort)
          if (next === null || abort.signal.aborted) return
          const requiresConversation = next.provider === 'conversation'
          const nextConversationRoute = requiresConversation
            ? conversationRouteFromProjection({ next: conversationRoute })
            : null
          if (requiresConversation && nextConversationRoute === null) {
            throw new Error('The current conversation model is unavailable.')
          }
          const nextSelection = requiresConversation
            ? { ...next, conversationRoute: nextConversationRoute }
            : next
          const same = selection !== null
            && selection.provider === nextSelection.provider
            && selection.targetLanguage === nextSelection.targetLanguage
            && selection.maxTextChars === nextSelection.maxTextChars
            && selection.version === nextSelection.version
            && sameConversationRoute(selection.conversationRoute, nextSelection.conversationRoute)
          if (!same) {
            setTranslation({ text: sourceText, pending: false, failed: false, error: '' })
            setSelection(nextSelection)
          } else if (translation.failed) {
            controllerRef.current?.retry()
          }
          setMode('translated')
        } catch (error) {
          if (abort.signal.aborted) return
          setStartError(messageOf(error, t('startFailed')))
        } finally {
          if (startAbortRef.current === abort) startAbortRef.current = null
          if (!abort.signal.aborted) setStarting(false)
        }
      }

      const beginTranslationWithConversationModel = async (route) => {
        if (starting) return
        const normalized = conversationRouteFromProjection({ next: route })
        if (normalized === null) {
          cancelSummary()
          setStartError(t('conversationModelUnavailable'))
          setMode(selection !== null ? 'translated' : 'original')
          return
        }
        cancelSummary()
        setStarting(true)
        setStartError('')
        setMode('translated')
        const abort = new AbortController()
        startAbortRef.current = abort
        try {
          const next = await translationSelectionFromLimits(abort)
          if (next === null || abort.signal.aborted) return
          setTranslation({ text: sourceText, pending: false, failed: false, error: '' })
          setSelection({ ...next, conversationRoute: normalized })
        } catch (error) {
          if (abort.signal.aborted) return
          setStartError(messageOf(error, t('startFailed')))
          if (selection === null) setMode('original')
        } finally {
          if (startAbortRef.current === abort) startAbortRef.current = null
          if (!abort.signal.aborted) setStarting(false)
        }
      }

      const handleToggle = () => {
        if (starting) return
        if (mode !== 'original') {
          startAbortRef.current?.abort()
          if (mode === 'summary') cancelSummary()
          setMode('original')
          return
        }
        void beginTranslation()
      }

      const handleLongTranslate = () => {
        if (starting) return
        void beginTranslationWithConversationModel(conversationRoute)
      }

      const handleSummaryClick = () => {
        if (starting || summaryPending || !summaryEnabled) return
        void beginSummary()
      }

      const handleSummaryLongPress = () => {
        if (starting || summaryPending || !summaryEnabled) return
        void beginSummary({ conversation: true, route: conversationRoute })
      }

      const handleRetry = () => {
        if (starting) return
        if (mode === 'summary') {
          const request = summaryRequestRef.current
          const conversation = request.conversation || providerForSummary === 'conversation'
          const route = conversation
            ? (conversationRoute ?? request.route)
            : null
          void beginSummary({ conversation, route })
          return
        }
        if (selection?.conversationRoute !== undefined) {
          void beginTranslationWithConversationModel(conversationRoute ?? selection.conversationRoute)
          return
        }
        void beginTranslation()
      }

      const translatePress = useLongPress({
        onClick: handleToggle,
        onLongPress: handleLongTranslate,
        disabled: starting,
      })
      const summaryPress = useLongPress({
        onClick: handleSummaryClick,
        onLongPress: handleSummaryLongPress,
        disabled: starting || summaryPending,
      })
      const summaryBottomPress = useLongPress({
        onClick: handleSummaryClick,
        onLongPress: handleSummaryLongPress,
        disabled: starting || summaryPending,
      })

      const labels = React.useMemo(() => ({
        code: {
          copyLabel: t('copy'),
          copiedLabel: t('copied'),
          toolbarLabels: {
            codeLabel: t('codeTitle'),
            wrapLabel: t('wrap'),
            unwrapLabel: t('unwrap'),
          },
        },
        footnotes: t('footnotes'),
      }), [t])

      const translated = mode === 'translated' && selection !== null
      const summaryView = mode === 'summary'
      const contentText = translated
        ? translation.text
        : (summaryView ? (summaryText || sourceText) : sourceText)
      const hasText = sourceText.trim() !== ''
      const showSpinner = starting
        || (translated && translation.pending)
        || (summaryView && summaryPending)
      const spinnerLabel = summaryView && summaryPending ? t('summarizing') : t('translating')
      const actionLabel = mode === 'original' ? t('translate') : t('viewOriginal')
      const stateName = translated
        ? (translation.failed ? 'failed' : translation.pending ? 'pending' : 'ready')
        : (summaryView
          ? (summaryFailed ? 'failed' : summaryPending ? 'pending' : 'ready')
          : 'original')
      let content
      if (typeof renderFactorySlot === 'function') {
        content = renderFactorySlot('conversation.chat.reasoning.content', {
          text: contentText,
          running: summaryView ? false : isRunning,
          labels,
        })
      } else {
        content = h('div', { className: 'cot-plain' }, contentText)
      }

      const failureDetail = summaryView
        ? (summaryFailed ? localizeErrorMessage(summaryError, t) : '')
        : (startError !== ''
            ? localizeErrorMessage(startError, t)
            : (translated && translation.failed ? localizeErrorMessage(translation.error, t) : ''))
      const showFailure = summaryView
        ? (summaryFailed || failureDetail !== '')
        : (failureDetail !== '' || (translated && translation.failed))
      const failureLabel = summaryView ? t('summaryFailed') : (translated ? t('failed') : null)
      const translateTitle = mode === 'original'
        ? t('translateLongPressHint')
        : t('viewOriginalLongPressHint')

      const bar = hasText
        ? h('div', { className: 'cot-bar' },
            h('button', {
              type: 'button',
              className: 'cot-toggle',
              disabled: starting,
              title: translateTitle,
              'aria-busy': starting ? true : undefined,
              ...translatePress,
            }, actionLabel),
            summaryEnabled
              ? h('button', {
                  type: 'button',
                  className: 'cot-toggle',
                  disabled: starting || summaryPending,
                  title: t('summaryLongPressHint'),
                  'aria-busy': summaryPending ? true : undefined,
                  'data-cot-summary-position': 'top',
                  ...summaryPress,
                }, t('summarize'))
              : null,
            showSpinner
              ? h('span', { className: 'cot-status', role: 'status' },
                  h('span', { className: 'cot-spin', 'aria-hidden': 'true' }),
                  spinnerLabel,
                )
              : null,
            showFailure
              ? h('span', {
                  className: 'cot-status cot-error',
                  role: 'status',
                  title: failureDetail || undefined,
                },
                failureLabel,
                failureLabel !== null && failureDetail !== '' ? ' · ' : null,
                failureDetail !== '' ? failureDetail : null,
                )
              : null,
            showFailure && (translated || summaryView)
              ? h('button', {
                  type: 'button',
                  className: 'cot-retry',
                  disabled: starting || summaryPending,
                  onClick: handleRetry,
                }, t('retry'))
              : null,
          )
        : null

      const summaryFooter = hasText && summaryEnabled
        ? h('div', { className: 'cot-bottom' },
            h('button', {
              type: 'button',
              className: 'cot-toggle',
              disabled: starting || summaryPending,
              title: t('summaryLongPressHint'),
              'aria-busy': summaryPending ? true : undefined,
              'data-cot-summary-position': 'bottom',
              ...summaryBottomPress,
            }, t('summarize')),
          )
        : null

      return h('div', {
        className: 'cot-root',
        'data-cot-translator': 'true',
        'data-translation-view': summaryView ? 'summary' : (translated ? 'translated' : 'original'),
        'data-translation-state': stateName,
      },
        h('style', null, CSS),
        bar,
        content,
        summaryFooter,
      )
    }

    function useConfigForm(form) {
      const subscribe = React.useCallback((listener) => {
        if (form === null || form === undefined || typeof form.subscribe !== 'function') return () => {}
        return form.subscribe(listener)
      }, [form])
      const getSnapshot = React.useCallback(() => {
        if (form === null || form === undefined || typeof form.getSnapshot !== 'function') return undefined
        return form.getSnapshot()
      }, [form])
      return React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
    }

    function SettingField(props) {
      const { id, label, hint, value, type, placeholder, disabled, onCommit, onClear, validate, t, clearOnSuccess } = props
      const accepted = typeof value === 'string' ? value : ''
      const [text, setText] = React.useState(accepted)
      const [saving, setSaving] = React.useState(false)
      const [error, setError] = React.useState('')
      const [saved, setSaved] = React.useState(false)
      const focusedRef = React.useRef(false)
      const dirtyRef = React.useRef(false)
      const savedTimer = React.useRef(null)

      React.useEffect(() => {
        if (!focusedRef.current && !dirtyRef.current) setText(accepted)
      }, [accepted])

      React.useEffect(() => () => {
        if (savedTimer.current !== null) clearTimeout(savedTimer.current)
      }, [])

      const markSaved = () => {
        setSaved(true)
        if (savedTimer.current !== null) clearTimeout(savedTimer.current)
        savedTimer.current = setTimeout(() => {
          savedTimer.current = null
          setSaved(false)
        }, 1800)
      }

      const commit = async (raw) => {
        if (saving) return
        const candidate = String(raw).trim()
        if (candidate === accepted) {
          dirtyRef.current = false
          setText(accepted)
          return
        }
        const message = typeof validate === 'function' ? validate(candidate) : ''
        if (message) {
          setError(message)
          setSaved(false)
          return
        }
        setSaving(true)
        setError('')
        setSaved(false)
        try {
          const ok = await onCommit(candidate)
          if (ok === true) {
            dirtyRef.current = false
            setText(clearOnSuccess === true ? '' : candidate)
            markSaved()
          } else {
            setError(t('saveFailed'))
          }
        } catch {
          setError(t('saveFailed'))
        } finally {
          setSaving(false)
        }
      }

      const handleBlur = () => {
        focusedRef.current = false
        if (dirtyRef.current) void commit(text)
      }

      const clear = async () => {
        if (saving || typeof onClear !== 'function') return
        setSaving(true)
        setError('')
        setSaved(false)
        try {
          const ok = await onClear()
          if (ok === true) {
            dirtyRef.current = false
            setText('')
            markSaved()
          } else {
            setError(t('saveFailed'))
          }
        } catch {
          setError(t('saveFailed'))
        } finally {
          setSaving(false)
        }
      }

      return h('div', { className: 'cot-field' },
        h('label', { htmlFor: id }, label),
        h('div', { className: 'cot-input-row' },
          h('input', {
            id,
            type: type ?? 'text',
            className: 'cot-input',
            value: text,
            placeholder,
            disabled: disabled || saving,
            autoComplete: 'off',
            spellCheck: false,
            'aria-invalid': error ? true : undefined,
            'aria-describedby': hint ? `${id}-hint` : undefined,
            onFocus: () => { focusedRef.current = true },
            onChange: (event) => {
              setText(event.target.value)
              dirtyRef.current = true
              setSaved(false)
              if (error) setError('')
            },
            onBlur: handleBlur,
            onKeyDown: (event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                event.currentTarget.blur()
              }
            },
          }),
          typeof onClear === 'function'
            ? h('button', {
                type: 'button',
                className: 'cot-clear',
                disabled: disabled || saving,
                onClick: () => { void clear() },
              }, t('clearKey'))
            : null,
        ),
        hint ? h('p', { id: `${id}-hint`, className: 'cot-hint' }, hint) : null,
        error ? h('p', { className: 'cot-error', role: 'alert' }, error) : null,
        saving
          ? h('p', { className: 'cot-meta', role: 'status' }, t('saving'))
          : (saved ? h('p', { className: 'cot-meta cot-saved', role: 'status' }, t('saved')) : null),
      )
    }

    function SelectField(props) {
      const { id, label, hint, value, options, disabled, onCommit, t } = props
      const accepted = typeof value === 'string' ? value : ''
      const [selected, setSelected] = React.useState(accepted)
      const [saving, setSaving] = React.useState(false)
      const [error, setError] = React.useState('')
      const [saved, setSaved] = React.useState(false)
      const pendingRef = React.useRef(null)
      const savedTimer = React.useRef(null)

      React.useEffect(() => {
        if (pendingRef.current !== null) {
          if (accepted === pendingRef.current) {
            pendingRef.current = null
            setSelected(accepted)
          }
          return
        }
        setSelected(accepted)
      }, [accepted])

      React.useEffect(() => () => {
        if (savedTimer.current !== null) clearTimeout(savedTimer.current)
      }, [])

      const markSaved = () => {
        setSaved(true)
        if (savedTimer.current !== null) clearTimeout(savedTimer.current)
        savedTimer.current = setTimeout(() => {
          savedTimer.current = null
          setSaved(false)
        }, 1800)
      }

      const handleChange = async (event) => {
        const next = event.target.value
        if (next === accepted) {
          setSelected(next)
          return
        }
        setSelected(next)
        setSaving(true)
        setError('')
        setSaved(false)
        pendingRef.current = next
        try {
          const ok = await onCommit(next)
          if (ok === true) {
            markSaved()
          } else {
            pendingRef.current = null
            setSelected(accepted)
            setError(t('saveFailed'))
          }
        } catch {
          pendingRef.current = null
          setSelected(accepted)
          setError(t('saveFailed'))
        } finally {
          setSaving(false)
        }
      }

      return h('div', { className: 'cot-field' },
        h('label', { htmlFor: id }, label),
        h('select', {
          id,
          className: 'cot-select',
          value: selected,
          disabled: disabled || saving,
          'aria-invalid': error ? true : undefined,
          'aria-describedby': hint ? `${id}-hint` : undefined,
          onChange: (event) => { void handleChange(event) },
        }, options.map(option => h('option', { key: option.value, value: option.value }, option.label))),
        hint ? h('p', { id: `${id}-hint`, className: 'cot-hint' }, hint) : null,
        error ? h('p', { className: 'cot-error', role: 'alert' }, error) : null,
        saving
          ? h('p', { className: 'cot-meta', role: 'status' }, t('saving'))
          : (saved ? h('p', { className: 'cot-meta cot-saved', role: 'status' }, t('saved')) : null),
      )
    }

    function validateBaseUrl(t) {
      return (next) => {
        if (next === '') return t('invalidBaseUrl')
        try {
          const url = new URL(next)
          return url.protocol === 'http:' || url.protocol === 'https:' ? '' : t('invalidBaseUrl')
        } catch {
          return t('invalidBaseUrl')
        }
      }
    }

    function TranslationSettings(props) {
      const { t, cotConfigForm: form } = props
      const snapshot = useConfigForm(form)
      const style = h('style', null, CSS)
      if (props.view !== undefined && props.view !== 'page') return null
      if (form === null || form === undefined || snapshot === undefined) return null
      if (snapshot.status === 'loading') {
        return h('div', { className: 'cot-settings' }, style,
          h('p', { className: 'cot-notice', role: 'status' }, t('settingsLoading')),
        )
      }
      if (snapshot.status === 'unavailable'
        || snapshot.value === null
        || typeof snapshot.value !== 'object'
        || Array.isArray(snapshot.value)) {
        return h('div', { className: 'cot-settings' }, style,
          h('p', { className: 'cot-notice', role: 'status' }, t('settingsUnavailable')),
        )
      }
      const value = snapshot.value
      const disabled = snapshot.writable !== true
      const commit = async (field, next) => {
        try {
          return await form.set(field, next)
        } catch {
          return false
        }
      }
      const provider = typeof value.provider === 'string' ? value.provider : 'openai'
      const targetLanguage = typeof value.targetLanguage === 'string' ? value.targetLanguage : 'auto'
      const baseUrl = typeof value.openaiBaseUrl === 'string' ? value.openaiBaseUrl : ''
      const model = typeof value.openaiModel === 'string' ? value.openaiModel : ''
      return h('div', { className: 'cot-settings' },
        style,
        disabled ? h('p', { className: 'cot-notice cot-warning', role: 'status' }, t('readOnly')) : null,
        h(SelectField, {
          id: 'cot-provider',
          label: t('provider'),
          value: provider,
          disabled,
          t,
          options: [
            { value: 'bing', label: t('providerBing') },
            { value: 'mymemory', label: t('providerMyMemory') },
            { value: 'openai', label: t('providerOpenai') },
            { value: 'conversation', label: t('providerConversation') },
          ],
          onCommit: (next) => commit('provider', next),
        }),
        h(SettingField, {
          id: 'cot-target-language',
          label: t('targetLanguage'),
          value: targetLanguage,
          disabled,
          t,
          placeholder: 'auto',
          validate: (next) => TARGET_LANGUAGE_PATTERN.test(next) ? '' : t('invalidLanguage'),
          onCommit: (next) => commit('targetLanguage', next),
        }),
        h('h3', { className: 'cot-section-title' }, t('openaiSection')),
        h(SettingField, {
          id: 'cot-openai-base-url',
          label: t('openaiBaseUrl'),
          value: baseUrl,
          disabled,
          t,
          placeholder: 'http://127.0.0.1:11434/v1',
          validate: validateBaseUrl(t),
          onCommit: (next) => commit('openaiBaseUrl', next),
        }),
        h(SettingField, {
          id: 'cot-openai-model',
          label: t('openaiModel'),
          value: model,
          disabled,
          t,
          placeholder: 'translategemma:4b-8k',
          validate: (next) => next === '' ? t('invalidModel') : '',
          onCommit: (next) => commit('openaiModel', next),
        }),
        h(SettingField, {
          id: 'cot-openai-api-key',
          label: t('openaiApiKey'),
          value: '',
          type: 'password',
          disabled,
          t,
          clearOnSuccess: true,
          placeholder: '••••••••',
          onCommit: (next) => commit('openaiApiKey', next),
          onClear: () => commit('openaiApiKey', ''),
        }),
      )
    }

    function registerUi(ctx) {
      const form = ctx.configForms.get(ROW_ID)
      const api = () => {
        const remoteApi = ctx.get(`remote.${SERVICE_KEY}`)
        if (remoteApi === undefined) throw new Error('The translation service is not ready. Try again.')
        return remoteApi
      }
      const callLimits = async (signal) => {
        const result = await api().limits(signal)
        if (signal !== null && signal !== undefined && signal.aborted) {
          throw signal.reason ?? new Error('Translation cancelled.')
        }
        if (result === null || typeof result !== 'object' || result.ok !== true) {
          const message = result !== null && typeof result === 'object'
            && result.error !== null && typeof result.error === 'object'
            && typeof result.error.message === 'string'
            ? result.error.message
            : 'Could not read translation settings.'
          throw new Error(message)
        }
        return result.value
      }
      const callTranslate = async (request, signal) => {
        const result = await api().translate(request, signal)
        if (signal !== null && signal !== undefined && signal.aborted) {
          throw signal.reason ?? new Error('Translation cancelled.')
        }
        if (result === null || typeof result !== 'object' || result.ok !== true) {
          const message = result !== null && typeof result === 'object'
            && result.error !== null && typeof result.error === 'object'
            && typeof result.error.message === 'string'
            ? result.error.message
            : 'Translation failed.'
          throw new Error(message)
        }
        return result.value
      }
      const callSummarize = async (request, signal) => {
        const result = await api().summarize(request, signal)
        if (signal !== null && signal !== undefined && signal.aborted) {
          throw signal.reason ?? new Error('Summary cancelled.')
        }
        if (result === null || typeof result !== 'object' || result.ok !== true) {
          const message = result !== null && typeof result === 'object'
            && result.error !== null && typeof result.error === 'object'
            && typeof result.error.message === 'string'
            ? result.error.message
            : 'Summary failed.'
          throw new Error(message)
        }
        return result.value
      }
      const getLocale = () => {
        try {
          return String(ctx.locale.getLocale().active || 'en')
        } catch {
          return 'en'
        }
      }

      ctx.effect(() => ctx.locale.register(NS, 'en', EN), 'cot-translator: locale (en)')
      ctx.effect(() => ctx.locale.register(NS, 'zh', ZH), 'cot-translator: locale (zh)')

      ctx.slots.inject('conversation.chat.reasoning.body', () => ctx.slots.register({
        name: 'conversation.chat.reasoning.body',
        locale: NS,
        inject: () => ({
          cotLimits: callLimits,
          cotTranslate: callTranslate,
          cotSummarize: callSummarize,
          cotConfigForm: form,
          cotGetLocale: getLocale,
        }),
      }, TranslationBody))

      ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
        name: 'plugins.bundle.config',
        key: BUNDLE_KEY,
        locale: NS,
        inject: () => ({ cotConfigForm: form }),
      }, TranslationSettings))
    }

    return {
      inject: ['remote', 'slots', 'locale', 'configForms'],
      async apply(ctx) {
        const unmountRemote = await ctx.remote.$mount(createRemoteContribution())
        let ui
        try {
          ui = ctx.inject(['remote.cotTranslator', 'slots', 'locale', 'configForms'], (child) => {
            registerUi(child)
          })
          await ui
        } catch (error) {
          try {
            await ui?.dispose?.()
          } catch {
            // Preserve the activation error below.
          }
          await unmountRemote()
          throw error
        }
        return async () => {
          try {
            await ui.dispose()
          } finally {
            await unmountRemote()
          }
        }
      },
    }
  },
})
