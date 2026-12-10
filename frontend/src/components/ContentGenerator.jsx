import {
  AlertCircle,
  Bookmark,
  Check,
  Copy,
  FileText,
  Hash,
  Layers,
  Loader2,
  Sparkles,
  Users,
  Wand2,
  X,
} from 'lucide-react'

const GENERATOR_PLATFORMS = ['Instagram', 'LinkedIn', 'Twitter']
const IDEA_COUNTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

export function ContentGenerator({
  topic,
  onTopicChange,
  platform,
  onPlatformChange,
  audience,
  onAudienceChange,
  count,
  onCountChange,
  ideas,
  isLoading,
  error,
  onDismissError,
  onGenerate,
  lastRequestMeta,
  copiedId,
  onCopyIdea,
  onSaveIdea,
  onCreateDraft,
  renderPlatformBadge,
}) {
  return (
    <section
      className="cf-card cf-card--ai cf-content-gen"
      aria-labelledby="ai-content-generator-heading"
    >
      <div className="cf-card__header cf-card__header--wrap">
        <div className="cf-ai-title-wrap">
          <span className="cf-ai-badge">
            <Sparkles size={13} /> Google ADK · Gemini AI
          </span>
          <h2 id="ai-content-generator-heading" className="cf-card__title">
            AI Content Generator
          </h2>
          <p className="cf-card__subtitle">
            Generate tailored social media content ideas powered by your CreatorFlow FastAPI backend
          </p>
        </div>

        {lastRequestMeta && !isLoading && ideas.length > 0 && (
          <div className="cf-content-gen__summary" aria-label="Last generation parameters">
            {renderPlatformBadge(lastRequestMeta.platform)}
            <span className="cf-chip">
              <Users size={12} /> {lastRequestMeta.audience}
            </span>
            <span className="cf-impact-tag">
              {ideas.length} {ideas.length === 1 ? 'idea' : 'ideas'}
            </span>
          </div>
        )}
      </div>

      <form className="cf-content-gen__form" onSubmit={onGenerate} noValidate>
        <div className="cf-field cf-content-gen__field--topic">
          <label htmlFor="cg-topic">
            <Hash size={13} /> Topic
          </label>
          <input
            id="cg-topic"
            type="text"
            value={topic}
            onChange={(e) => onTopicChange(e.target.value)}
            placeholder="e.g., AI productivity tools, personal branding, SaaS growth"
            disabled={isLoading}
            required
          />
        </div>

        <div className="cf-field">
          <label htmlFor="cg-platform">
            <Layers size={13} /> Platform
          </label>
          <select
            id="cg-platform"
            value={platform}
            onChange={(e) => onPlatformChange(e.target.value)}
            disabled={isLoading}
          >
            {GENERATOR_PLATFORMS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="cf-field cf-content-gen__field--audience">
          <label htmlFor="cg-audience">
            <Users size={13} /> Target Audience
          </label>
          <input
            id="cg-audience"
            type="text"
            value={audience}
            onChange={(e) => onAudienceChange(e.target.value)}
            placeholder="e.g., Solo founders, fitness coaches, B2B marketers"
            disabled={isLoading}
            required
          />
        </div>

        <div className="cf-field">
          <label htmlFor="cg-count">Number of Ideas</label>
          <select
            id="cg-count"
            value={count}
            onChange={(e) => onCountChange(Number(e.target.value))}
            disabled={isLoading}
          >
            {IDEA_COUNTS.map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Idea' : 'Ideas'}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="cf-btn cf-btn--primary cf-content-gen__submit"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 size={16} className="cf-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Wand2 size={16} />
              <span>Generate Ideas</span>
            </>
          )}
        </button>
      </form>

      {error && (
        <div className="cf-alert cf-alert--error" role="alert">
          <div className="cf-alert__icon">
            <AlertCircle size={18} />
          </div>
          <div className="cf-alert__body">
            <strong>Unable to generate ideas</strong>
            <p>{error}</p>
          </div>
          <button
            type="button"
            className="cf-icon-btn cf-alert__close"
            aria-label="Dismiss error"
            onClick={onDismissError}
          >
            <X size={15} />
          </button>
        </div>
      )}

      {isLoading ? (
        <div className="cf-content-gen__loading" role="status" aria-live="polite">
          <div className="cf-content-gen__loading-banner">
            <Loader2 size={18} className="cf-spin" />
            <span>
              Asking CreatorFlow Gemini agent for {count} {platform}{' '}
              {count === 1 ? 'idea' : 'ideas'}...
            </span>
          </div>
          <div className="cf-content-gen__grid">
            {Array.from({ length: Math.min(Number(count) || 3, 6) }).map((_, idx) => (
              <div key={idx} className="cf-skeleton-card" aria-hidden="true">
                <div className="cf-skeleton cf-skeleton--badge" />
                <div className="cf-skeleton cf-skeleton--title" />
                <div className="cf-skeleton cf-skeleton--line" />
                <div className="cf-skeleton cf-skeleton--line short" />
              </div>
            ))}
          </div>
        </div>
      ) : ideas.length > 0 ? (
        <div className="cf-content-gen__grid">
          {ideas.map((idea) => (
            <article key={idea.id} className="cf-gen-card">
              <div className="cf-gen-card__top">
                <div className="cf-gen-card__badges">
                  <span className="cf-gen-card__index">#{idea.index}</span>
                  {renderPlatformBadge(idea.platform)}
                </div>
                <button
                  type="button"
                  className="cf-icon-btn cf-icon-btn--sm"
                  title="Copy idea"
                  aria-label={`Copy idea ${idea.index}`}
                  onClick={() => onCopyIdea(idea)}
                >
                  {copiedId === idea.id ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              <h3 className="cf-gen-card__title">{idea.title}</h3>

              {idea.description && (
                <p className="cf-gen-card__desc">{idea.description}</p>
              )}

              <div className="cf-gen-card__footer">
                <span className="cf-chip cf-gen-card__audience" title={idea.audience}>
                  <Users size={12} /> {idea.audience}
                </span>
                <div className="cf-gen-card__actions">
                  <button
                    type="button"
                    className="cf-btn cf-btn--ghost cf-btn--sm"
                    onClick={() => onSaveIdea(idea)}
                  >
                    <Bookmark size={14} />
                    <span>Save</span>
                  </button>
                  <button
                    type="button"
                    className="cf-btn cf-btn--soft cf-btn--sm"
                    onClick={() => onCreateDraft(idea)}
                  >
                    <FileText size={14} />
                    <span>Draft</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="cf-empty cf-content-gen__empty">
          <Sparkles size={28} />
          <p>
            Enter a topic, pick your platform and target audience, and click{' '}
            <strong>Generate Ideas</strong> to get AI-crafted concepts from the backend.
          </p>
        </div>
      )}
    </section>
  )
}
