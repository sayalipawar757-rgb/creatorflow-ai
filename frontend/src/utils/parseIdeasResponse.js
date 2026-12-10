/**
 * Strip simple Markdown emphasis/heading syntax for clean UI display.
 */
function stripMarkdown(text) {
  return text
    .replace(/^#{1,6}\s+/, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^\*{1,2}|\*{1,2}$/g, '')
    .trim()
}

/**
 * Split a single LLM text block into individual idea strings when it contains
 * a numbered list, bullet list, or multi-paragraph items.
 */
function splitIdeaTextBlock(rawText) {
  const normalized = rawText.replace(/\r\n/g, '\n').trim()
  if (!normalized) return []

  const lines = normalized.split('\n')
  const numberedLineRe = /^\s*(?:#{1,6}\s*)?(?:\*{1,2})?(\d{1,2})[.)]\s+(.+)$/

  const numberedIndices = []
  lines.forEach((line, idx) => {
    if (numberedLineRe.test(line)) {
      numberedIndices.push(idx)
    }
  })

  if (numberedIndices.length >= 2) {
    const chunks = []
    for (let i = 0; i < numberedIndices.length; i += 1) {
      const start = numberedIndices[i]
      const end = i + 1 < numberedIndices.length ? numberedIndices[i + 1] : lines.length
      const firstLineMatch = lines[start].match(numberedLineRe)
      const firstContent = firstLineMatch ? firstLineMatch[2] : lines[start]
      const restLines = lines.slice(start + 1, end).filter((l) => !/^\s*---+\s*$/.test(l))
      const combined = [firstContent, ...restLines].join('\n').trim()
      if (combined) chunks.push(combined)
    }
    return chunks
  }

  const bulletLineRe = /^\s*[-*•]\s+(.+)$/
  const bulletIndices = []
  lines.forEach((line, idx) => {
    if (bulletLineRe.test(line)) {
      bulletIndices.push(idx)
    }
  })

  if (bulletIndices.length >= 2) {
    const chunks = []
    for (let i = 0; i < bulletIndices.length; i += 1) {
      const start = bulletIndices[i]
      const end = i + 1 < bulletIndices.length ? bulletIndices[i + 1] : lines.length
      const firstLineMatch = lines[start].match(bulletLineRe)
      const firstContent = firstLineMatch ? firstLineMatch[1] : lines[start]
      const restLines = lines.slice(start + 1, end)
      const combined = [firstContent, ...restLines].join('\n').trim()
      if (combined) chunks.push(combined)
    }
    return chunks
  }

  const paragraphs = normalized
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)

  if (paragraphs.length >= 2) {
    // Drop conversational intro line like "Here are 5 ideas:" if followed by actual ideas
    if (paragraphs[0].endsWith(':') && paragraphs.length > 2) {
      return paragraphs.slice(1)
    }
    return paragraphs
  }

  return [normalized]
}

/**
 * Extract a clean title and description from an idea text string.
 */
function extractTitleAndDescription(text, index) {
  const cleanedLines = text
    .split('\n')
    .map((line) => stripMarkdown(line.replace(/^\s*[-*•]\s+/, '• ')))
    .filter(Boolean)

  if (cleanedLines.length === 0) {
    return { title: `Content Idea #${index + 1}`, description: '' }
  }

  const firstLine = cleanedLines[0]
  const remaining = cleanedLines.slice(1).join('\n').trim()

  // Check for "Title: Description" or "Title - Description" on the first line
  const separatorMatch = firstLine.match(/^([^:—–-]{4,95}?)\s*(?::|—|–|-)\s+(.+)$/)
  if (separatorMatch) {
    const titlePart = separatorMatch[1].trim()
    const bodyPart = separatorMatch[2].trim()
    const fullDescription = remaining ? `${bodyPart}\n${remaining}` : bodyPart
    return {
      title: titlePart,
      description: fullDescription,
    }
  }

  if (remaining) {
    return {
      title: firstLine,
      description: remaining,
    }
  }

  return {
    title: firstLine,
    description: '',
  }
}

/**
 * Parse the FastAPI /api/generate-ideas `ideas` array into normalized idea card objects.
 */
export function parseIdeasResponse(rawIdeas, meta) {
  const list = Array.isArray(rawIdeas)
    ? rawIdeas
    : typeof rawIdeas === 'string'
      ? [rawIdeas]
      : []

  const normalizedItems = []
  const timestamp = Date.now()

  list.forEach((entry) => {
    if (entry && typeof entry === 'object') {
      const title = stripMarkdown(String(entry.title || entry.headline || `Content Idea #${normalizedItems.length + 1}`))
      const description = stripMarkdown(
        String(entry.description || entry.hook || entry.content || entry.body || ''),
      )
      normalizedItems.push({
        id: `ai-gen-${timestamp}-${normalizedItems.length + 1}`,
        index: normalizedItems.length + 1,
        title,
        description,
        rawText: description ? `${title}\n${description}` : title,
        platform: meta.platform,
        topic: meta.topic,
        audience: meta.audience,
      })
      return
    }

    if (typeof entry === 'string') {
      const splitChunks = splitIdeaTextBlock(entry)
      splitChunks.forEach((chunk) => {
        const cleanChunk = chunk.replace(/^\s*\d{1,2}[.)]\s+/, '').trim()
        if (!cleanChunk) return
        const { title, description } = extractTitleAndDescription(
          cleanChunk,
          normalizedItems.length,
        )
        normalizedItems.push({
          id: `ai-gen-${timestamp}-${normalizedItems.length + 1}`,
          index: normalizedItems.length + 1,
          title,
          description,
          rawText: description ? `${title}\n${description}` : title,
          platform: meta.platform,
          topic: meta.topic,
          audience: meta.audience,
        })
      })
    }
  })

  return normalizedItems
}
