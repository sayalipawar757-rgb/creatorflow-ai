import { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  Bookmark,
  Bot,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  Edit3,
  FileText,
  Filter,
  Layers,
  LayoutDashboard,
  Lightbulb,
  Menu,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings,
  Sparkles,
  Trash2,
  TrendingUp,
  Wand2,
  X,
  Zap,
} from 'lucide-react'
import './App.css'
import { ContentGenerator } from './components/ContentGenerator'
import { parseIdeasResponse } from './utils/parseIdeasResponse'

const API_BASE_URL = 'http://localhost:8000'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'content-generator', label: 'AI Content Generator', icon: Wand2 },
  { id: 'ideas', label: 'AI Idea Generator', icon: Lightbulb },
  { id: 'calendar', label: 'Content Calendar', icon: Calendar },
  { id: 'drafts', label: 'My Drafts', icon: FileText },
  { id: 'assistant', label: 'AI Assistant', icon: Bot },
  { id: 'settings', label: 'Settings', icon: Settings },
]

const PLATFORMS = ['Instagram', 'LinkedIn', 'X (Twitter)', 'YouTube', 'TikTok']

const PLATFORM_META = {
  Instagram: { short: 'IG', tone: 'purple' },
  LinkedIn: { short: 'IN', tone: 'indigo' },
  Twitter: { short: 'TW', tone: 'slate' },
  'X (Twitter)': { short: 'X', tone: 'slate' },
  YouTube: { short: 'YT', tone: 'violet' },
  TikTok: { short: 'TT', tone: 'fuchsia' },
}

const INITIAL_POSTS = [
  {
    id: 'post-1',
    title: '5 AI Hooks That Doubled My LinkedIn Reach',
    platform: 'LinkedIn',
    format: 'Carousel',
    status: 'scheduled',
    dateLabel: 'Tomorrow, 9:00 AM',
    dateISO: '2026-12-11',
    caption:
      'Most creators lose readers in the first 8 words. Here are 5 tested opening lines you can plug into your next post.',
    updatedAt: 'Scheduled',
    engagement: 'Est. High',
  },
  {
    id: 'post-2',
    title: 'Behind the Scenes: My 15-Min Content Workflow',
    platform: 'Instagram',
    format: 'Reels',
    status: 'scheduled',
    dateLabel: 'Dec 12, 6:30 PM',
    dateISO: '2026-12-12',
    caption:
      'Batching ideas, scripting hooks, and scheduling an entire week before my morning coffee cools down.',
    updatedAt: 'Scheduled',
    engagement: 'Est. 6.4% ER',
  },
  {
    id: 'post-3',
    title: 'Why Most Creator Funnels Leak Leads (And the Fix)',
    platform: 'X (Twitter)',
    format: 'Thread',
    status: 'scheduled',
    dateLabel: 'Dec 14, 11:00 AM',
    dateISO: '2026-12-14',
    caption:
      'A 7-part breakdown on turning casual replies into loyal newsletter subscribers without feeling salesy.',
    updatedAt: 'Scheduled',
    engagement: 'Est. Viral',
  },
  {
    id: 'post-4',
    title: '2027 Social Media Trends Every Solo Creator Needs',
    platform: 'YouTube',
    format: 'Video Script',
    status: 'draft',
    dateLabel: 'Unscheduled',
    dateISO: '2026-12-16',
    caption:
      'Micro-communities, AI-assisted repurposing, and raw storytelling are replacing over-produced feeds.',
    updatedAt: 'Edited 2h ago',
    engagement: 'Draft',
  },
  {
    id: 'post-5',
    title: 'How I Repurpose 1 Podcast into 12 Short Clips',
    platform: 'TikTok',
    format: 'Short Video',
    status: 'draft',
    dateLabel: 'Unscheduled',
    dateISO: '2026-12-17',
    caption:
      'Step-by-step clip selection framework: pick high-contrast opinions, tighten pauses, and add visual captions.',
    updatedAt: 'Edited yesterday',
    engagement: 'Draft',
  },
  {
    id: 'post-6',
    title: '3 Storytelling Frameworks for Product Launches',
    platform: 'LinkedIn',
    format: 'Text Post',
    status: 'draft',
    dateLabel: 'Unscheduled',
    dateISO: '2026-12-18',
    caption:
      'Use Problem-Agitate-Shift when launching SaaS features so your audience sees themselves in the story.',
    updatedAt: 'Edited 2d ago',
    engagement: 'Draft',
  },
  {
    id: 'post-7',
    title: 'Weekly Creator Toolkit: Apps I Actually Pay For',
    platform: 'Instagram',
    format: 'Carousel',
    status: 'draft',
    dateLabel: 'Unscheduled',
    dateISO: '2026-12-19',
    caption:
      'No bloated stack—just 5 lean tools for scripting, visual design, analytics, and calendar planning.',
    updatedAt: 'Edited 3d ago',
    engagement: 'Draft',
  },
  {
    id: 'post-8',
    title: 'Stop Posting Without a Content Pillar Matrix',
    platform: 'LinkedIn',
    format: 'Carousel',
    status: 'published',
    dateLabel: 'Dec 9, 9:00 AM',
    dateISO: '2026-12-09',
    caption:
      'Map 4 core pillars across educate, inspire, prove, and convert so you never stare at a blank cursor again.',
    updatedAt: 'Published Dec 9',
    engagement: '4.8% ER · 1.9k likes',
  },
  {
    id: 'post-9',
    title: '60-Second Hook Audit Before You Hit Publish',
    platform: 'Instagram',
    format: 'Reels',
    status: 'published',
    dateLabel: 'Dec 7, 5:00 PM',
    dateISO: '2026-12-07',
    caption:
      'If your first line does not spark curiosity or promise a clear outcome, rewrite it twice before posting.',
    updatedAt: 'Published Dec 7',
    engagement: '6.2% ER · 840 saves',
  },
  {
    id: 'post-10',
    title: 'Creator Burnout Is a Systems Problem',
    platform: 'X (Twitter)',
    format: 'Thread',
    status: 'published',
    dateLabel: 'Dec 5, 10:30 AM',
    dateISO: '2026-12-05',
    caption:
      'Consistency does not come from willpower—it comes from reusable templates and an automated idea bank.',
    updatedAt: 'Published Dec 5',
    engagement: '3.9% ER · 312 reposts',
  },
  {
    id: 'post-11',
    title: 'My AI Editorial Calendar Walkthrough',
    platform: 'YouTube',
    format: 'Tutorial',
    status: 'published',
    dateLabel: 'Dec 3, 2:00 PM',
    dateISO: '2026-12-03',
    caption:
      'Live walkthrough of planning 30 days of cross-platform social content in under 45 minutes.',
    updatedAt: 'Published Dec 3',
    engagement: '7.1% CTR · 14.2k views',
  },
]

const INITIAL_IDEAS = [
  {
    id: 'idea-1',
    title: '3 Mistakes Creators Make With AI Captions (And How to Sound Human)',
    platform: 'LinkedIn',
    format: 'Carousel',
    category: 'AI Workflow',
    hook: 'Everyone can spot generic AI copy in 2 seconds. Fix these 3 habits today.',
    score: '96/100',
  },
  {
    id: 'idea-2',
    title: 'My Sunday 30-Minute Content Reset Routine',
    platform: 'Instagram',
    format: 'Reels',
    category: 'Productivity',
    hook: 'How I enter Monday with 5 posts drafted and zero creative stress.',
    score: '92/100',
  },
  {
    id: 'idea-3',
    title: 'Teardown: Why This 4-Slide Carousel Got 2,400 Saves',
    platform: 'Instagram',
    format: 'Carousel',
    category: 'Growth Breakdown',
    hook: 'High save rates beat vanity likes every single time. Look at slide #2.',
    score: '94/100',
  },
  {
    id: 'idea-4',
    title: 'Build a Personal Swipe File That Writes Half Your Posts',
    platform: 'X (Twitter)',
    format: 'Thread',
    category: 'Copywriting',
    hook: 'Stop starting from scratch. Tag hooks by emotion and format.',
    score: '89/100',
  },
  {
    id: 'idea-5',
    title: '1-Person Media Engine: From Voice Note to 5 Platforms',
    platform: 'YouTube',
    format: 'Deep Dive',
    category: 'Repurposing',
    hook: 'Record one 5-minute voice memo and watch it turn into a full week of posts.',
    score: '91/100',
  },
  {
    id: 'idea-6',
    title: 'POV: You Finally Stopped Chasing Every Algorithm Update',
    platform: 'TikTok',
    format: 'Short Video',
    category: 'Creator Mindset',
    hook: 'Algorithms change monthly. Audience trust compounds for years.',
    score: '88/100',
  },
]

const AI_SUGGESTION_POOL = [
  {
    id: 'sug-1',
    title: 'Turn "Stop Posting Without a Content Pillar Matrix" into a TikTok Hook',
    reason: 'Your LinkedIn carousel had 4.8% engagement—repurposing high-performers lifts reach by ~34%.',
    platform: 'TikTok',
    format: 'Short Video',
    impact: '+34% Projected Reach',
    hook: 'Still posting random topics every morning? Steal my 4-pillar content matrix in 30 seconds.',
  },
  {
    id: 'sug-2',
    title: 'Publish a "Save-Worthy Checklist" on Thursday at 6:30 PM',
    reason: 'Audience activity peaks on Thursday evenings for your Instagram visual guides.',
    platform: 'Instagram',
    format: 'Carousel',
    impact: 'Peak Save Window',
    hook: 'Before you publish your next post, run through this 5-point CreatorFlow checklist.',
  },
  {
    id: 'sug-3',
    title: 'Write a Contrarian Opinion Thread on AI Authenticity',
    reason: 'Creator workflow debates are trending +42% across X and LinkedIn this week.',
    platform: 'X (Twitter)',
    format: 'Thread',
    impact: 'Trending Topic',
    hook: 'Unpopular opinion: AI does not make your content boring—skipping your point of view does.',
  },
  {
    id: 'sug-4',
    title: 'Follow Up Your YouTube Walkthrough With a Template Breakdown',
    reason: 'Viewers who watched your editorial calendar video often convert on companion cheat sheets.',
    platform: 'LinkedIn',
    format: 'Text Post',
    impact: 'High Conversion',
    hook: 'After 14k views on my calendar walkthrough, here is the exact weekly cadence inside it.',
  },
  {
    id: 'sug-5',
    title: 'Create a 45-Second "Before & After Hook Rewrite" Reel',
    reason: 'Side-by-side copy transformations drive strong completion rates and comments.',
    platform: 'Instagram',
    format: 'Reels',
    impact: 'High Retention',
    hook: 'Watch me turn a forgettable intro line into a scroll-stopping hook in 10 seconds.',
  },
]

const INITIAL_ASSISTANT_MESSAGES = [
  {
    id: 'msg-1',
    role: 'assistant',
    text: 'Hi Maya! I am your CreatorFlow AI Assistant. Ask me to write hooks, repurpose a draft, build a carousel outline, or recommend your best posting slots.',
    timestamp: 'Just now',
  },
]

function buildLocalIdeas(topic, platform, tone) {
  const cleanTopic = topic.trim() || 'AI content planning'
  return [
    {
      id: `gen-${Date.now()}-1`,
      title: `The ${tone} Guide to Mastering ${cleanTopic}`,
      platform,
      format: platform === 'Instagram' || platform === 'LinkedIn' ? 'Carousel' : 'Short Video',
      category: 'Educational',
      hook: `Most creators overcomplicate ${cleanTopic}. Here is the 3-step blueprint that actually works.`,
      score: '95/100',
    },
    {
      id: `gen-${Date.now()}-2`,
      title: `5 ${cleanTopic} Myths Costing You Reach in 2027`,
      platform,
      format: platform === 'X (Twitter)' ? 'Thread' : 'Text Post',
      category: 'Contrarian',
      hook: `Stop following outdated advice on ${cleanTopic}. Let’s replace myth #1 with data.`,
      score: '92/100',
    },
    {
      id: `gen-${Date.now()}-3`,
      title: `How I Use ${cleanTopic} to Save 6 Hours Every Week`,
      platform,
      format: platform === 'YouTube' ? 'Tutorial' : 'Reels',
      category: 'Behind the Scenes',
      hook: `Steal my repeatable ${cleanTopic} workflow—from raw spark to scheduled post in 15 minutes.`,
      score: '90/100',
    },
  ]
}

function buildAssistantReply(prompt, posts, ideas, brandVoice) {
  const lower = prompt.toLowerCase()
  const draftCount = posts.filter((p) => p.status === 'draft').length
  const scheduledCount = posts.filter((p) => p.status === 'scheduled').length

  if (lower.includes('hook')) {
    return (
      `Here are 3 ${brandVoice.toLowerCase()} hooks tailored for your feed:\n` +
      `1. "You don’t need more posting frequency—you need a sharper first 8 words."\n` +
      `2. "I audited 20 creator accounts this week. Every fast-growing one did this on Slide 1."\n` +
      `3. "Before you batch next week’s content, steal this 3-part hook formula."`
    )
  }

  if (lower.includes('carousel')) {
    return (
      `Suggested 5-slide carousel structure:\n` +
      `• Slide 1 (Hook): Bold outcome + tension ("How to plan 14 days of content in 45 mins")\n` +
      `• Slide 2 (Problem): Why winging it daily leads to burnout\n` +
      `• Slide 3 (System): Your 4 content pillars in a simple grid\n` +
      `• Slide 4 (Execution): Batching hooks vs. visuals separately\n` +
      `• Slide 5 (CTA): "Save this for Sunday planning & drop ‘FLOW’ for my checklist."`
    )
  }

  if (lower.includes('time') || lower.includes('schedule') || lower.includes('when')) {
    return (
      `Based on your current queue (${scheduledCount} scheduled, ${draftCount} drafts), your strongest upcoming windows are:\n` +
      `• LinkedIn: Tue & Thu at 8:45 AM – 9:30 AM\n` +
      `• Instagram: Wed & Fri at 6:00 PM – 7:00 PM\n` +
      `• X (Twitter): Mon & Thu at 11:00 AM\n` +
      `Tip: Moving 1 draft from My Drafts into Dec 13 keeps your weekend cadence consistent.`
    )
  }

  return (
    `Great angle! In a ${brandVoice.toLowerCase()} voice, lead with a specific result rather than a broad tip. ` +
    `You currently have ${ideas.length} saved ideas and ${draftCount} drafts ready to polish—try pairing "${
      posts[0]?.title || 'your top post'
    }" with a clear 1-sentence CTA asking readers to save or share their biggest bottleneck.`
  )
}

function App() {
  const [activeNav, setActiveNav] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const [posts, setPosts] = useState(INITIAL_POSTS)
  const [ideas, setIdeas] = useState(INITIAL_IDEAS)
  const [suggestionOffset, setSuggestionOffset] = useState(0)

  // Settings state (reflected dynamically in header welcome message & AI tone)
  const [settings, setSettings] = useState({
    creatorName: 'Maya Lin',
    workspaceName: 'CreatorFlow Studio',
    brandVoice: 'Bold & Actionable',
    defaultPlatform: 'LinkedIn',
    weeklyGoal: 5,
    autoHashtags: true,
    smartScheduling: true,
  })

  // Modal state for creating or editing content
  const [modalOpen, setModalOpen] = useState(false)
  const [editingPostId, setEditingPostId] = useState(null)
  const [formState, setFormState] = useState({
    title: '',
    platform: 'LinkedIn',
    format: 'Carousel',
    status: 'scheduled',
    dateLabel: 'Dec 15, 9:00 AM',
    dateISO: '2026-12-15',
    caption: '',
  })

  // AI Idea Generator state
  const [ideaTopic, setIdeaTopic] = useState('AI Social Media Workflows')
  const [ideaPlatform, setIdeaPlatform] = useState('LinkedIn')
  const [ideaTone, setIdeaTone] = useState('Actionable')
  const [generatedIdeas, setGeneratedIdeas] = useState(() =>
    buildLocalIdeas('AI Social Media Workflows', 'LinkedIn', 'Actionable'),
  )

  // AI Content Generator (FastAPI + Gemini ADK backend) state
  const [cgTopic, setCgTopic] = useState('')
  const [cgPlatform, setCgPlatform] = useState('Instagram')
  const [cgAudience, setCgAudience] = useState('')
  const [cgCount, setCgCount] = useState(5)
  const [cgIdeas, setCgIdeas] = useState([])
  const [cgLoading, setCgLoading] = useState(false)
  const [cgError, setCgError] = useState(null)
  const [cgLastMeta, setCgLastMeta] = useState(null)

  // AI Assistant state
  const [assistantMessages, setAssistantMessages] = useState(INITIAL_ASSISTANT_MESSAGES)
  const [assistantInput, setAssistantInput] = useState('')
  const [copiedId, setCopiedId] = useState(null)

  // Subtle toast notification
  const [toast, setToast] = useState(null)

  const showToast = (message) => {
    setToast(message)
    window.clearTimeout(window.__creatorflowToastTimer)
    window.__creatorflowToastTimer = window.setTimeout(() => {
      setToast(null)
    }, 3000)
  }

  // Derived statistics for the 4 KPI cards
  const stats = useMemo(() => {
    const scheduledCount = posts.filter((p) => p.status === 'scheduled').length
    const draftCount = posts.filter((p) => p.status === 'draft').length
    const publishedCount = posts.filter((p) => p.status === 'published').length

    return [
      {
        id: 'ideas',
        label: 'Total Ideas',
        value: ideas.length,
        delta: '+3 this week',
        icon: Lightbulb,
        accent: 'purple',
      },
      {
        id: 'scheduled',
        label: 'Scheduled Posts',
        value: scheduledCount,
        delta: 'Next up tomorrow',
        icon: Calendar,
        accent: 'indigo',
      },
      {
        id: 'drafts',
        label: 'Total Drafts',
        value: draftCount,
        delta: 'Ready for review',
        icon: FileText,
        accent: 'violet',
      },
      {
        id: 'published',
        label: 'Published Posts',
        value: publishedCount,
        delta: '+18% avg. reach',
        icon: CheckCircle2,
        accent: 'fuchsia',
      },
    ]
  }, [ideas.length, posts])

  // Search-filtered lists
  const normalizedQuery = searchQuery.trim().toLowerCase()

  const upcomingPosts = useMemo(() => {
    return posts.filter(
      (post) =>
        post.status === 'scheduled' &&
        (!normalizedQuery ||
          post.title.toLowerCase().includes(normalizedQuery) ||
          post.platform.toLowerCase().includes(normalizedQuery) ||
          post.caption.toLowerCase().includes(normalizedQuery)),
    )
  }, [posts, normalizedQuery])

  const recentContent = useMemo(() => {
    return posts.filter((post) => {
      const matchesStatus = statusFilter === 'all' || post.status === statusFilter
      const matchesQuery =
        !normalizedQuery ||
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.platform.toLowerCase().includes(normalizedQuery) ||
        post.format.toLowerCase().includes(normalizedQuery)
      return matchesStatus && matchesQuery
    })
  }, [posts, statusFilter, normalizedQuery])

  const filteredDrafts = useMemo(() => {
    return posts.filter(
      (post) =>
        post.status === 'draft' &&
        (!normalizedQuery ||
          post.title.toLowerCase().includes(normalizedQuery) ||
          post.platform.toLowerCase().includes(normalizedQuery) ||
          post.caption.toLowerCase().includes(normalizedQuery)),
    )
  }, [posts, normalizedQuery])

  const visibleSuggestions = useMemo(() => {
    const list = []
    for (let i = 0; i < 3; i += 1) {
      list.push(AI_SUGGESTION_POOL[(suggestionOffset + i) % AI_SUGGESTION_POOL.length])
    }
    return list
  }, [suggestionOffset])

  // Modal helpers
  const openCreateModal = (prefill = {}) => {
    setEditingPostId(null)
    setFormState({
      title: prefill.title || '',
      platform: prefill.platform || settings.defaultPlatform,
      format: prefill.format || 'Carousel',
      status: prefill.status || 'scheduled',
      dateLabel: prefill.dateLabel || 'Dec 15, 9:00 AM',
      dateISO: prefill.dateISO || '2026-12-15',
      caption: prefill.caption || '',
    })
    setModalOpen(true)
  }

  const openEditModal = (post) => {
    setEditingPostId(post.id)
    setFormState({
      title: post.title,
      platform: post.platform,
      format: post.format,
      status: post.status,
      dateLabel: post.dateLabel,
      dateISO: post.dateISO,
      caption: post.caption,
    })
    setModalOpen(true)
  }

  const handleSavePost = (e) => {
    e.preventDefault()
    if (!formState.title.trim()) return

    if (editingPostId) {
      setPosts((prev) =>
        prev.map((item) =>
          item.id === editingPostId
            ? {
                ...item,
                ...formState,
                title: formState.title.trim(),
                updatedAt:
                  formState.status === 'published'
                    ? 'Published just now'
                    : formState.status === 'scheduled'
                      ? 'Scheduled'
                      : 'Edited just now',
                engagement:
                  formState.status === 'published'
                    ? 'Just published'
                    : formState.status === 'scheduled'
                      ? 'Est. High'
                      : 'Draft',
              }
            : item,
        ),
      )
      showToast('Content updated successfully.')
    } else {
      const newPost = {
        id: `post-${Date.now()}`,
        title: formState.title.trim(),
        platform: formState.platform,
        format: formState.format,
        status: formState.status,
        dateLabel:
          formState.status === 'draft'
            ? 'Unscheduled'
            : formState.dateLabel || formState.dateISO,
        dateISO: formState.dateISO || '2026-12-15',
        caption:
          formState.caption.trim() ||
          'Crafted in CreatorFlow AI with a high-retention hook and clear call to action.',
        updatedAt:
          formState.status === 'published'
            ? 'Published just now'
            : formState.status === 'scheduled'
              ? 'Scheduled'
              : 'Created just now',
        engagement:
          formState.status === 'published'
            ? 'Live now'
            : formState.status === 'scheduled'
              ? 'Est. High'
              : 'Draft',
      }
      setPosts((prev) => [newPost, ...prev])
      showToast(`Added "${newPost.title}" to ${formState.status}.`)
    }

    setModalOpen(false)
  }

  const handlePublishNow = (postId) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              status: 'published',
              dateLabel: 'Published Today',
              updatedAt: 'Published just now',
              engagement: 'Live · Tracking reach',
            }
          : post,
      ),
    )
    showToast('Post published! Stats updated.')
  }

  const handleScheduleDraft = (postId) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              status: 'scheduled',
              dateLabel: 'Dec 15, 10:00 AM',
              dateISO: '2026-12-15',
              updatedAt: 'Scheduled',
              engagement: 'Est. High',
            }
          : post,
      ),
    )
    showToast('Draft moved to Upcoming Posts.')
  }

  const handleDeletePost = (postId) => {
    setPosts((prev) => prev.filter((post) => post.id !== postId))
    showToast('Content removed.')
  }

  const handleGenerateIdeas = (e) => {
    e.preventDefault()
    const fresh = buildLocalIdeas(ideaTopic, ideaPlatform, ideaTone)
    setGeneratedIdeas(fresh)
    showToast(`Generated 3 fresh ${ideaPlatform} ideas!`)
  }

  const handleSaveIdeaToBank = (idea) => {
    const alreadyExists = ideas.some((item) => item.title === idea.title)
    if (alreadyExists) {
      showToast('Idea is already saved in your bank.')
      return
    }
    setIdeas((prev) => [{ ...idea, id: `idea-${Date.now()}` }, ...prev])
    showToast('Saved to Total Ideas!')
  }

  const handleTurnIdeaIntoDraft = (idea) => {
    const newDraft = {
      id: `post-${Date.now()}`,
      title: idea.title,
      platform: idea.platform,
      format: idea.format,
      status: 'draft',
      dateLabel: 'Unscheduled',
      dateISO: '2026-12-18',
      caption: idea.hook,
      updatedAt: 'Created from AI Idea',
      engagement: 'Draft',
    }
    setPosts((prev) => [newDraft, ...prev])
    showToast('Created new draft from idea!')
  }

  const handleGenerateContentIdeas = async (e) => {
    e.preventDefault()

    const cleanTopic = cgTopic.trim()
    const cleanAudience = cgAudience.trim()
    const numericCount = Math.min(10, Math.max(1, Number(cgCount) || 5))

    if (!cleanTopic) {
      setCgError('Please enter a topic before generating ideas.')
      return
    }
    if (!cleanAudience) {
      setCgError('Please enter a target audience before generating ideas.')
      return
    }

    setCgLoading(true)
    setCgError(null)

    try {
      const response = await fetch(`${API_BASE_URL}/api/generate-ideas`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          topic: cleanTopic,
          platform: cgPlatform,
          audience: cleanAudience,
          count: numericCount,
        }),
      })

      let payload = null
      try {
        payload = await response.json()
      } catch {
        payload = null
      }

      if (!response.ok) {
        const detail =
          (payload && (payload.detail || payload.message || payload.error)) ||
          `Server responded with status ${response.status} (${response.statusText || 'Error'})`
        throw new Error(typeof detail === 'string' ? detail : JSON.stringify(detail))
      }

      if (!payload || payload.success === false) {
        throw new Error(payload?.detail || 'The backend returned an unsuccessful response.')
      }

      const parsed = parseIdeasResponse(payload.ideas, {
        topic: cleanTopic,
        platform: cgPlatform,
        audience: cleanAudience,
      })

      if (parsed.length === 0) {
        throw new Error('No content ideas were returned by the AI agent. Please try another topic.')
      }

      setCgIdeas(parsed)
      setCgLastMeta({
        topic: cleanTopic,
        platform: cgPlatform,
        audience: cleanAudience,
        count: numericCount,
      })
      showToast(`Generated ${parsed.length} ${cgPlatform} content ${parsed.length === 1 ? 'idea' : 'ideas'}!`)
    } catch (err) {
      if (err instanceof TypeError) {
        setCgError(
          `Could not connect to the CreatorFlow backend at ${API_BASE_URL}. Please ensure the FastAPI server is running on port 8000.`,
        )
      } else {
        setCgError(err?.message || 'An unexpected error occurred while generating ideas.')
      }
    } finally {
      setCgLoading(false)
    }
  }

  const handleSaveBackendIdea = (idea) => {
    handleSaveIdeaToBank({
      title: idea.title,
      platform: idea.platform,
      format: idea.platform === 'Twitter' ? 'Thread' : 'Carousel',
      category: idea.topic || 'AI Generated',
      hook: idea.description || idea.title,
      score: 'AI Match',
    })
  }

  const handleDraftBackendIdea = (idea) => {
    handleTurnIdeaIntoDraft({
      title: idea.title,
      platform: idea.platform,
      format: idea.platform === 'Twitter' ? 'Thread' : 'Carousel',
      hook: idea.description || idea.title,
    })
  }

  const handleSendAssistantMessage = (customPrompt) => {
    const text = (customPrompt ?? assistantInput).trim()
    if (!text) return

    const userMsg = {
      id: `msg-u-${Date.now()}`,
      role: 'user',
      text,
      timestamp: 'Just now',
    }
    const aiReply = {
      id: `msg-a-${Date.now() + 1}`,
      role: 'assistant',
      text: buildAssistantReply(text, posts, ideas, settings.brandVoice),
      timestamp: 'Just now',
    }

    setAssistantMessages((prev) => [...prev, userMsg, aiReply])
    if (!customPrompt) setAssistantInput('')
  }

  const handleCopyText = (id, text) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {})
    }
    setCopiedId(id)
    window.setTimeout(() => setCopiedId(null), 1800)
    showToast('Copied to clipboard!')
  }

  const handleNavSelect = (id) => {
    setActiveNav(id)
    setSidebarOpen(false)
  }

  const firstName = settings.creatorName.split(' ')[0] || 'Creator'

  const renderPlatformBadge = (platform) => {
    const meta = PLATFORM_META[platform] || { short: 'AI', tone: 'purple' }
    return (
      <span className={`platform-badge platform-badge--${meta.tone}`}>
        <span className="platform-badge__dot">{meta.short}</span>
        {platform}
      </span>
    )
  }

  const renderStatusPill = (status) => {
    const labels = {
      scheduled: 'Scheduled',
      draft: 'Draft',
      published: 'Published',
    }
    return <span className={`status-pill status-pill--${status}`}>{labels[status] || status}</span>
  }

  const contentGeneratorProps = {
    topic: cgTopic,
    onTopicChange: setCgTopic,
    platform: cgPlatform,
    onPlatformChange: setCgPlatform,
    audience: cgAudience,
    onAudienceChange: setCgAudience,
    count: cgCount,
    onCountChange: setCgCount,
    ideas: cgIdeas,
    isLoading: cgLoading,
    error: cgError,
    onDismissError: () => setCgError(null),
    onGenerate: handleGenerateContentIdeas,
    lastRequestMeta: cgLastMeta,
    copiedId,
    onCopyIdea: (idea) => handleCopyText(idea.id, idea.rawText),
    onSaveIdea: handleSaveBackendIdea,
    onCreateDraft: handleDraftBackendIdea,
    renderPlatformBadge,
  }

  return (
    <div className="cf-app">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <button
          type="button"
          className="cf-backdrop"
          aria-label="Close navigation menu"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`cf-sidebar ${sidebarOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
        <div className="cf-sidebar__top">
          <div className="cf-brand">
            <div className="cf-brand__logo">
              <Sparkles size={20} />
            </div>
            <div className="cf-brand__text">
              <span className="cf-brand__name">CreatorFlow AI</span>
              <span className="cf-brand__tag">Content Planner</span>
            </div>
            <button
              type="button"
              className="cf-icon-btn cf-sidebar__close"
              aria-label="Close sidebar"
              onClick={() => setSidebarOpen(false)}
            >
              <X size={18} />
            </button>
          </div>

          <nav className="cf-nav">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const isActive = activeNav === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`cf-nav__item ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleNavSelect(item.id)}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                  {item.id === 'drafts' && (
                    <span className="cf-nav__count">
                      {posts.filter((p) => p.status === 'draft').length}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="cf-sidebar__footer">
          <div className="cf-goal-card">
            <div className="cf-goal-card__head">
              <span className="cf-goal-card__title">
                <Zap size={14} /> Weekly Cadence
              </span>
              <span className="cf-goal-card__ratio">
                {Math.min(posts.filter((p) => p.status === 'published').length, settings.weeklyGoal)}/
                {settings.weeklyGoal}
              </span>
            </div>
            <div className="cf-progress">
              <div
                className="cf-progress__bar"
                style={{
                  width: `${Math.min(
                    100,
                    Math.round(
                      (posts.filter((p) => p.status === 'published').length /
                        Math.max(1, settings.weeklyGoal)) *
                        100,
                    ),
                  )}%`,
                }}
              />
            </div>
            <p className="cf-goal-card__hint">
              {settings.workspaceName} · {settings.brandVoice}
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="cf-main-wrap">
        {/* Dashboard Header */}
        <header className="cf-header">
          <div className="cf-header__left">
            <button
              type="button"
              className="cf-icon-btn cf-menu-toggle"
              aria-label="Open navigation menu"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div className="cf-welcome">
              <h1 className="cf-welcome__title">Welcome back, {firstName}</h1>
              <p className="cf-welcome__subtitle">
                Plan, generate, and schedule high-converting content with CreatorFlow AI.
              </p>
            </div>
          </div>

          <div className="cf-header__actions">
            <div className="cf-search">
              <Search size={16} className="cf-search__icon" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posts, drafts, platforms..."
                aria-label="Search content"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="cf-search__clear"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <button
              type="button"
              className="cf-btn cf-btn--primary"
              onClick={() => openCreateModal()}
            >
              <Plus size={17} />
              <span>Create Content</span>
            </button>
          </div>
        </header>

        {/* Active View Content */}
        <main className="cf-content">
          {activeNav === 'dashboard' && (
            <>
              {/* Four Statistics Cards */}
              <section className="cf-stats-grid" aria-label="Content statistics">
                {stats.map((stat) => {
                  const Icon = stat.icon
                  return (
                    <article key={stat.id} className="cf-stat-card">
                      <div className="cf-stat-card__top">
                        <span className="cf-stat-card__label">{stat.label}</span>
                        <div className={`cf-stat-card__icon cf-stat-card__icon--${stat.accent}`}>
                          <Icon size={18} />
                        </div>
                      </div>
                      <div className="cf-stat-card__value">{stat.value}</div>
                      <div className="cf-stat-card__delta">
                        <TrendingUp size={13} />
                        <span>{stat.delta}</span>
                      </div>
                    </article>
                  )
                })}
              </section>

              {/* Main Dashboard Sections */}
              <div className="cf-dashboard-grid">
                <div className="cf-dashboard-primary">
                  {/* Upcoming Posts Section */}
                  <section className="cf-card" aria-labelledby="upcoming-heading">
                    <div className="cf-card__header">
                      <div>
                        <h2 id="upcoming-heading" className="cf-card__title">
                          Upcoming Posts
                        </h2>
                        <p className="cf-card__subtitle">
                          Scheduled across your social channels
                        </p>
                      </div>
                      <button
                        type="button"
                        className="cf-link-btn"
                        onClick={() => setActiveNav('calendar')}
                      >
                        <span>View Calendar</span>
                        <ChevronRight size={15} />
                      </button>
                    </div>

                    {upcomingPosts.length === 0 ? (
                      <div className="cf-empty">
                        <Calendar size={28} />
                        <p>No upcoming posts match your filter.</p>
                        <button
                          type="button"
                          className="cf-btn cf-btn--soft"
                          onClick={() => openCreateModal({ status: 'scheduled' })}
                        >
                          Schedule a Post
                        </button>
                      </div>
                    ) : (
                      <div className="cf-list">
                        {upcomingPosts.map((post) => (
                          <article key={post.id} className="cf-post-row">
                            <div className="cf-post-row__main">
                              <div className="cf-post-row__meta">
                                {renderPlatformBadge(post.platform)}
                                <span className="cf-chip">{post.format}</span>
                                <span className="cf-time">
                                  <Clock size={13} />
                                  {post.dateLabel}
                                </span>
                              </div>
                              <h3 className="cf-post-row__title">{post.title}</h3>
                              <p className="cf-post-row__excerpt">{post.caption}</p>
                            </div>
                            <div className="cf-post-row__actions">
                              <button
                                type="button"
                                className="cf-btn cf-btn--ghost"
                                onClick={() => openEditModal(post)}
                              >
                                <Edit3 size={14} />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                className="cf-btn cf-btn--soft"
                                onClick={() => handlePublishNow(post.id)}
                              >
                                <Send size={14} />
                                <span>Publish</span>
                              </button>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </section>

                  {/* Recent Content Section */}
                  <section className="cf-card" aria-labelledby="recent-heading">
                    <div className="cf-card__header cf-card__header--wrap">
                      <div>
                        <h2 id="recent-heading" className="cf-card__title">
                          Recent Content
                        </h2>
                        <p className="cf-card__subtitle">
                          Manage drafts, scheduled items, and published wins
                        </p>
                      </div>

                      <div className="cf-filter-pills" role="tablist" aria-label="Filter recent content">
                        {[
                          { key: 'all', label: 'All' },
                          { key: 'scheduled', label: 'Scheduled' },
                          { key: 'draft', label: 'Drafts' },
                          { key: 'published', label: 'Published' },
                        ].map((tab) => (
                          <button
                            key={tab.key}
                            type="button"
                            role="tab"
                            aria-selected={statusFilter === tab.key}
                            className={`cf-pill ${statusFilter === tab.key ? 'is-active' : ''}`}
                            onClick={() => setStatusFilter(tab.key)}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {recentContent.length === 0 ? (
                      <div className="cf-empty">
                        <Filter size={26} />
                        <p>No content items match "{searchQuery || statusFilter}".</p>
                        <button
                          type="button"
                          className="cf-btn cf-btn--soft"
                          onClick={() => {
                            setSearchQuery('')
                            setStatusFilter('all')
                          }}
                        >
                          Reset Filters
                        </button>
                      </div>
                    ) : (
                      <div className="cf-table-list">
                        {recentContent.slice(0, 6).map((post) => (
                          <article key={post.id} className="cf-content-item">
                            <div className="cf-content-item__info">
                              <div className="cf-content-item__top">
                                {renderPlatformBadge(post.platform)}
                                {renderStatusPill(post.status)}
                                <span className="cf-muted">{post.updatedAt}</span>
                              </div>
                              <h3 className="cf-content-item__title">{post.title}</h3>
                              <span className="cf-content-item__sub">
                                {post.format} · {post.engagement}
                              </span>
                            </div>

                            <div className="cf-content-item__actions">
                              {post.status === 'draft' && (
                                <button
                                  type="button"
                                  className="cf-btn cf-btn--soft"
                                  onClick={() => handleScheduleDraft(post.id)}
                                >
                                  <Calendar size={14} />
                                  <span>Schedule</span>
                                </button>
                              )}
                              <button
                                type="button"
                                className="cf-icon-btn"
                                title="Edit content"
                                aria-label={`Edit ${post.title}`}
                                onClick={() => openEditModal(post)}
                              >
                                <Edit3 size={15} />
                              </button>
                              <button
                                type="button"
                                className="cf-icon-btn cf-icon-btn--danger"
                                title="Delete content"
                                aria-label={`Delete ${post.title}`}
                                onClick={() => handleDeletePost(post.id)}
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </section>
                </div>

                {/* AI Suggestions Section */}
                <aside className="cf-dashboard-secondary">
                  <section className="cf-card cf-card--ai" aria-labelledby="ai-suggestions-heading">
                    <div className="cf-card__header">
                      <div className="cf-ai-title-wrap">
                        <span className="cf-ai-badge">
                          <Sparkles size={14} /> AI Powered
                        </span>
                        <h2 id="ai-suggestions-heading" className="cf-card__title">
                          AI Suggestions
                        </h2>
                        <p className="cf-card__subtitle">
                          Smart next steps based on your content mix
                        </p>
                      </div>
                      <button
                        type="button"
                        className="cf-icon-btn"
                        title="Refresh suggestions"
                        aria-label="Refresh AI suggestions"
                        onClick={() => {
                          setSuggestionOffset((prev) => (prev + 1) % AI_SUGGESTION_POOL.length)
                          showToast('Refreshed AI suggestions.')
                        }}
                      >
                        <RefreshCw size={16} />
                      </button>
                    </div>

                    <div className="cf-suggestions">
                      {visibleSuggestions.map((sug) => (
                        <article key={sug.id} className="cf-suggestion-card">
                          <div className="cf-suggestion-card__top">
                            {renderPlatformBadge(sug.platform)}
                            <span className="cf-impact-tag">{sug.impact}</span>
                          </div>
                          <h3 className="cf-suggestion-card__title">{sug.title}</h3>
                          <p className="cf-suggestion-card__reason">{sug.reason}</p>
                          <div className="cf-suggestion-card__hook">
                            <Wand2 size={13} />
                            <span>"{sug.hook}"</span>
                          </div>
                          <div className="cf-suggestion-card__actions">
                            <button
                              type="button"
                              className="cf-btn cf-btn--primary cf-btn--sm"
                              onClick={() =>
                                openCreateModal({
                                  title: sug.title,
                                  platform: sug.platform,
                                  format: sug.format,
                                  status: 'draft',
                                  caption: sug.hook,
                                })
                              }
                            >
                              <Plus size={14} />
                              <span>Use Suggestion</span>
                            </button>
                            <button
                              type="button"
                              className="cf-btn cf-btn--ghost cf-btn--sm"
                              onClick={() =>
                                handleSaveIdeaToBank({
                                  title: sug.title,
                                  platform: sug.platform,
                                  format: sug.format,
                                  category: 'AI Suggestion',
                                  hook: sug.hook,
                                  score: '95/100',
                                })
                              }
                            >
                              <Bookmark size={14} />
                              <span>Save Idea</span>
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="cf-btn cf-btn--soft cf-btn--full"
                      onClick={() => setActiveNav('ideas')}
                    >
                      <Lightbulb size={16} />
                      <span>Open Full AI Idea Generator</span>
                      <ArrowUpRight size={15} />
                    </button>
                  </section>
                </aside>
              </div>

              {/* AI Content Generator Section */}
              <ContentGenerator {...contentGeneratorProps} />
            </>
          )}

          {activeNav === 'content-generator' && (
            <div className="cf-view-stack">
              <ContentGenerator {...contentGeneratorProps} />
            </div>
          )}

          {activeNav === 'ideas' && (
            <div className="cf-view-stack">
              <section className="cf-card cf-generator-card">
                <div className="cf-card__header">
                  <div>
                    <h2 className="cf-card__title">AI Idea Generator</h2>
                    <p className="cf-card__subtitle">
                      Generate scroll-stopping hooks and post formats without leaving your planner
                    </p>
                  </div>
                </div>

                <form className="cf-generator-form" onSubmit={handleGenerateIdeas}>
                  <div className="cf-field cf-field--grow">
                    <label htmlFor="idea-topic">Topic or Niche</label>
                    <input
                      id="idea-topic"
                      type="text"
                      value={ideaTopic}
                      onChange={(e) => setIdeaTopic(e.target.value)}
                      placeholder="e.g., Creator monetization, Notion templates, AI video editing"
                    />
                  </div>
                  <div className="cf-field">
                    <label htmlFor="idea-platform">Platform</label>
                    <select
                      id="idea-platform"
                      value={ideaPlatform}
                      onChange={(e) => setIdeaPlatform(e.target.value)}
                    >
                      {PLATFORMS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="cf-field">
                    <label htmlFor="idea-tone">Content Tone</label>
                    <select
                      id="idea-tone"
                      value={ideaTone}
                      onChange={(e) => setIdeaTone(e.target.value)}
                    >
                      <option value="Actionable">Actionable</option>
                      <option value="Contrarian">Contrarian</option>
                      <option value="Story-Driven">Story-Driven</option>
                      <option value="Educational">Educational</option>
                    </select>
                  </div>
                  <button type="submit" className="cf-btn cf-btn--primary cf-generator-submit">
                    <Sparkles size={16} />
                    <span>Generate Ideas</span>
                  </button>
                </form>

                <div className="cf-idea-results">
                  {generatedIdeas.map((idea) => (
                    <article key={idea.id} className="cf-idea-card">
                      <div className="cf-idea-card__top">
                        {renderPlatformBadge(idea.platform)}
                        <span className="cf-impact-tag">Score {idea.score}</span>
                      </div>
                      <h3>{idea.title}</h3>
                      <p className="cf-idea-card__hook">"{idea.hook}"</p>
                      <div className="cf-idea-card__footer">
                        <span className="cf-chip">{idea.format}</span>
                        <div className="cf-idea-card__btns">
                          <button
                            type="button"
                            className="cf-btn cf-btn--ghost cf-btn--sm"
                            onClick={() => handleSaveIdeaToBank(idea)}
                          >
                            <Bookmark size={14} />
                            <span>Save Idea</span>
                          </button>
                          <button
                            type="button"
                            className="cf-btn cf-btn--soft cf-btn--sm"
                            onClick={() => handleTurnIdeaIntoDraft(idea)}
                          >
                            <FileText size={14} />
                            <span>Create Draft</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="cf-card">
                <div className="cf-card__header">
                  <div>
                    <h2 className="cf-card__title">Saved Idea Bank ({ideas.length})</h2>
                    <p className="cf-card__subtitle">
                      Your curated library ready to turn into scheduled posts
                    </p>
                  </div>
                </div>
                <div className="cf-table-list">
                  {ideas
                    .filter(
                      (idea) =>
                        !normalizedQuery ||
                        idea.title.toLowerCase().includes(normalizedQuery) ||
                        idea.platform.toLowerCase().includes(normalizedQuery),
                    )
                    .map((idea) => (
                      <article key={idea.id} className="cf-content-item">
                        <div className="cf-content-item__info">
                          <div className="cf-content-item__top">
                            {renderPlatformBadge(idea.platform)}
                            <span className="cf-chip">{idea.category}</span>
                            <span className="cf-impact-tag">{idea.score}</span>
                          </div>
                          <h3 className="cf-content-item__title">{idea.title}</h3>
                          <span className="cf-content-item__sub">{idea.hook}</span>
                        </div>
                        <div className="cf-content-item__actions">
                          <button
                            type="button"
                            className="cf-btn cf-btn--soft cf-btn--sm"
                            onClick={() => handleTurnIdeaIntoDraft(idea)}
                          >
                            <Plus size={14} />
                            <span>Draft</span>
                          </button>
                        </div>
                      </article>
                    ))}
                </div>
              </section>
            </div>
          )}

          {activeNav === 'calendar' && (
            <section className="cf-card">
              <div className="cf-card__header cf-card__header--wrap">
                <div>
                  <h2 className="cf-card__title">Content Calendar</h2>
                  <p className="cf-card__subtitle">
                    Upcoming & published timeline across December 2026
                  </p>
                </div>
                <button
                  type="button"
                  className="cf-btn cf-btn--primary"
                  onClick={() => openCreateModal({ status: 'scheduled' })}
                >
                  <Plus size={16} />
                  <span>Schedule Post</span>
                </button>
              </div>

              <div className="cf-calendar-grid">
                {[
                  { day: 'Thu', date: '2026-12-10', label: 'Dec 10 (Today)' },
                  { day: 'Fri', date: '2026-12-11', label: 'Dec 11' },
                  { day: 'Sat', date: '2026-12-12', label: 'Dec 12' },
                  { day: 'Sun', date: '2026-12-13', label: 'Dec 13' },
                  { day: 'Mon', date: '2026-12-14', label: 'Dec 14' },
                  { day: 'Tue', date: '2026-12-15', label: 'Dec 15' },
                ].map((slot) => {
                  const dayPosts = posts.filter(
                    (p) =>
                      p.dateISO === slot.date &&
                      (!normalizedQuery ||
                        p.title.toLowerCase().includes(normalizedQuery) ||
                        p.platform.toLowerCase().includes(normalizedQuery)),
                  )
                  return (
                    <div key={slot.date} className="cf-cal-day">
                      <div className="cf-cal-day__head">
                        <span className="cf-cal-day__name">{slot.day}</span>
                        <span className="cf-cal-day__date">{slot.label}</span>
                      </div>
                      <div className="cf-cal-day__body">
                        {dayPosts.length === 0 ? (
                          <button
                            type="button"
                            className="cf-cal-empty"
                            onClick={() =>
                              openCreateModal({
                                status: 'scheduled',
                                dateISO: slot.date,
                                dateLabel: `${slot.label}, 10:00 AM`,
                              })
                            }
                          >
                            <Plus size={14} />
                            <span>Add slot</span>
                          </button>
                        ) : (
                          dayPosts.map((post) => (
                            <article key={post.id} className="cf-cal-item">
                              <div className="cf-cal-item__top">
                                {renderPlatformBadge(post.platform)}
                                {renderStatusPill(post.status)}
                              </div>
                              <h4>{post.title}</h4>
                              <p>{post.dateLabel}</p>
                              <div className="cf-cal-item__actions">
                                <button
                                  type="button"
                                  className="cf-btn cf-btn--ghost cf-btn--sm"
                                  onClick={() => openEditModal(post)}
                                >
                                  Edit
                                </button>
                                {post.status !== 'published' && (
                                  <button
                                    type="button"
                                    className="cf-btn cf-btn--soft cf-btn--sm"
                                    onClick={() => handlePublishNow(post.id)}
                                  >
                                    Publish
                                  </button>
                                )}
                              </div>
                            </article>
                          ))
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          )}

          {activeNav === 'drafts' && (
            <section className="cf-card">
              <div className="cf-card__header cf-card__header--wrap">
                <div>
                  <h2 className="cf-card__title">My Drafts ({filteredDrafts.length})</h2>
                  <p className="cf-card__subtitle">
                    Refine hooks, schedule slots, or publish finished posts
                  </p>
                </div>
                <button
                  type="button"
                  className="cf-btn cf-btn--primary"
                  onClick={() => openCreateModal({ status: 'draft' })}
                >
                  <Plus size={16} />
                  <span>New Draft</span>
                </button>
              </div>

              {filteredDrafts.length === 0 ? (
                <div className="cf-empty">
                  <Layers size={28} />
                  <p>No drafts right now. Generate an idea or start a fresh post.</p>
                  <button
                    type="button"
                    className="cf-btn cf-btn--soft"
                    onClick={() => openCreateModal({ status: 'draft' })}
                  >
                    Write a Draft
                  </button>
                </div>
              ) : (
                <div className="cf-list">
                  {filteredDrafts.map((draft) => (
                    <article key={draft.id} className="cf-post-row">
                      <div className="cf-post-row__main">
                        <div className="cf-post-row__meta">
                          {renderPlatformBadge(draft.platform)}
                          <span className="cf-chip">{draft.format}</span>
                          <span className="cf-muted">{draft.updatedAt}</span>
                        </div>
                        <h3 className="cf-post-row__title">{draft.title}</h3>
                        <p className="cf-post-row__excerpt">{draft.caption}</p>
                      </div>
                      <div className="cf-post-row__actions">
                        <button
                          type="button"
                          className="cf-btn cf-btn--ghost"
                          onClick={() => openEditModal(draft)}
                        >
                          <Edit3 size={14} />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          className="cf-btn cf-btn--soft"
                          onClick={() => handleScheduleDraft(draft.id)}
                        >
                          <Calendar size={14} />
                          <span>Schedule</span>
                        </button>
                        <button
                          type="button"
                          className="cf-btn cf-btn--primary"
                          onClick={() => handlePublishNow(draft.id)}
                        >
                          <Send size={14} />
                          <span>Publish</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {activeNav === 'assistant' && (
            <section className="cf-card cf-assistant-card">
              <div className="cf-card__header cf-card__header--wrap">
                <div>
                  <h2 className="cf-card__title">AI Content Assistant</h2>
                  <p className="cf-card__subtitle">
                    Local strategy copilot tuned to your {settings.brandVoice} brand voice
                  </p>
                </div>
                <div className="cf-prompt-chips">
                  {[
                    'Write 3 viral hooks',
                    'Outline a 5-slide carousel',
                    'Best posting times',
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      className="cf-pill"
                      onClick={() => handleSendAssistantMessage(prompt)}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cf-chat-log" aria-live="polite">
                {assistantMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`cf-chat-bubble cf-chat-bubble--${msg.role}`}
                  >
                    <div className="cf-chat-bubble__head">
                      <span>{msg.role === 'assistant' ? 'CreatorFlow AI' : firstName}</span>
                      <span>{msg.timestamp}</span>
                    </div>
                    <p className="cf-chat-bubble__text">{msg.text}</p>
                    {msg.role === 'assistant' && (
                      <div className="cf-chat-bubble__actions">
                        <button
                          type="button"
                          className="cf-btn cf-btn--ghost cf-btn--sm"
                          onClick={() => handleCopyText(msg.id, msg.text)}
                        >
                          {copiedId === msg.id ? <Check size={13} /> : <Copy size={13} />}
                          <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                        </button>
                        <button
                          type="button"
                          className="cf-btn cf-btn--soft cf-btn--sm"
                          onClick={() =>
                            openCreateModal({
                              title: 'AI Assistant Draft',
                              status: 'draft',
                              caption: msg.text,
                            })
                          }
                        >
                          <Plus size={13} />
                          <span>Save as Draft</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <form
                className="cf-chat-form"
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSendAssistantMessage()
                }}
              >
                <input
                  type="text"
                  value={assistantInput}
                  onChange={(e) => setAssistantInput(e.target.value)}
                  placeholder="Ask for hooks, carousel outlines, or scheduling advice..."
                  aria-label="Message AI Assistant"
                />
                <button type="submit" className="cf-btn cf-btn--primary">
                  <Send size={16} />
                  <span>Send</span>
                </button>
              </form>
            </section>
          )}

          {activeNav === 'settings' && (
            <section className="cf-card cf-settings-card">
              <div className="cf-card__header">
                <div>
                  <h2 className="cf-card__title">Workspace Settings</h2>
                  <p className="cf-card__subtitle">
                    Customize your creator profile, default channel, and AI voice preferences
                  </p>
                </div>
              </div>

              <form
                className="cf-settings-form"
                onSubmit={(e) => {
                  e.preventDefault()
                  showToast('Workspace settings saved!')
                }}
              >
                <div className="cf-settings-grid">
                  <div className="cf-field">
                    <label htmlFor="creator-name">Creator Name</label>
                    <input
                      id="creator-name"
                      type="text"
                      value={settings.creatorName}
                      onChange={(e) =>
                        setSettings((prev) => ({ ...prev, creatorName: e.target.value }))
                      }
                    />
                  </div>

                  <div className="cf-field">
                    <label htmlFor="workspace-name">Workspace Name</label>
                    <input
                      id="workspace-name"
                      type="text"
                      value={settings.workspaceName}
                      onChange={(e) =>
                        setSettings((prev) => ({ ...prev, workspaceName: e.target.value }))
                      }
                    />
                  </div>

                  <div className="cf-field">
                    <label htmlFor="brand-voice">AI Brand Voice</label>
                    <select
                      id="brand-voice"
                      value={settings.brandVoice}
                      onChange={(e) =>
                        setSettings((prev) => ({ ...prev, brandVoice: e.target.value }))
                      }
                    >
                      <option value="Bold & Actionable">Bold & Actionable</option>
                      <option value="Warm & Story-Driven">Warm & Story-Driven</option>
                      <option value="Analytical & Concise">Analytical & Concise</option>
                      <option value="Playful & Conversational">Playful & Conversational</option>
                    </select>
                  </div>

                  <div className="cf-field">
                    <label htmlFor="default-platform">Default Platform</label>
                    <select
                      id="default-platform"
                      value={settings.defaultPlatform}
                      onChange={(e) =>
                        setSettings((prev) => ({ ...prev, defaultPlatform: e.target.value }))
                      }
                    >
                      {PLATFORMS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="cf-field">
                    <label htmlFor="weekly-goal">Weekly Publishing Goal</label>
                    <input
                      id="weekly-goal"
                      type="number"
                      min="1"
                      max="21"
                      value={settings.weeklyGoal}
                      onChange={(e) =>
                        setSettings((prev) => ({
                          ...prev,
                          weeklyGoal: Math.max(1, Number(e.target.value) || 1),
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="cf-toggle-list">
                  <label className="cf-toggle">
                    <input
                      type="checkbox"
                      checked={settings.autoHashtags}
                      onChange={(e) =>
                        setSettings((prev) => ({ ...prev, autoHashtags: e.target.checked }))
                      }
                    />
                    <span>
                      <strong>Suggest platform-specific hashtags</strong>
                      <small>Automatically include 3–5 niche tags in new drafts</small>
                    </span>
                  </label>

                  <label className="cf-toggle">
                    <input
                      type="checkbox"
                      checked={settings.smartScheduling}
                      onChange={(e) =>
                        setSettings((prev) => ({ ...prev, smartScheduling: e.target.checked }))
                      }
                    />
                    <span>
                      <strong>Highlight peak engagement windows</strong>
                      <small>Recommend optimal morning and evening publish times</small>
                    </span>
                  </label>
                </div>

                <div className="cf-settings-footer">
                  <button type="submit" className="cf-btn cf-btn--primary">
                    <Check size={16} />
                    <span>Save Preferences</span>
                  </button>
                </div>
              </form>
            </section>
          )}
        </main>
      </div>

      {/* Create / Edit Content Modal */}
      {modalOpen && (
        <div
          className="cf-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false)
          }}
        >
          <div className="cf-modal">
            <div className="cf-modal__head">
              <div>
                <h2 id="modal-title">
                  {editingPostId ? 'Edit Content' : 'Create New Content'}
                </h2>
                <p>Plan a post, save a draft, or schedule directly to your calendar.</p>
              </div>
              <button
                type="button"
                className="cf-icon-btn"
                aria-label="Close modal"
                onClick={() => setModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form className="cf-modal__form" onSubmit={handleSavePost}>
              <div className="cf-field">
                <label htmlFor="post-title">Post Title / Hook</label>
                <input
                  id="post-title"
                  type="text"
                  required
                  value={formState.title}
                  onChange={(e) => setFormState((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g., 5 Hooks That Boost Carousel Saves"
                />
              </div>

              <div className="cf-modal__row">
                <div className="cf-field">
                  <label htmlFor="post-platform">Platform</label>
                  <select
                    id="post-platform"
                    value={formState.platform}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, platform: e.target.value }))
                    }
                  >
                    {PLATFORMS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="cf-field">
                  <label htmlFor="post-format">Format</label>
                  <select
                    id="post-format"
                    value={formState.format}
                    onChange={(e) => setFormState((prev) => ({ ...prev, format: e.target.value }))}
                  >
                    <option value="Carousel">Carousel</option>
                    <option value="Reels">Reels</option>
                    <option value="Thread">Thread</option>
                    <option value="Text Post">Text Post</option>
                    <option value="Short Video">Short Video</option>
                    <option value="Tutorial">Tutorial</option>
                  </select>
                </div>
              </div>

              <div className="cf-modal__row">
                <div className="cf-field">
                  <label htmlFor="post-status">Status</label>
                  <select
                    id="post-status"
                    value={formState.status}
                    onChange={(e) => setFormState((prev) => ({ ...prev, status: e.target.value }))}
                  >
                    <option value="scheduled">Scheduled</option>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>

                <div className="cf-field">
                  <label htmlFor="post-date">Schedule Date</label>
                  <input
                    id="post-date"
                    type="date"
                    value={formState.dateISO}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        dateISO: e.target.value,
                        dateLabel: `${e.target.value}, 9:00 AM`,
                      }))
                    }
                  />
                </div>
              </div>

              <div className="cf-field">
                <label htmlFor="post-caption">Caption / Outline</label>
                <textarea
                  id="post-caption"
                  rows={4}
                  value={formState.caption}
                  onChange={(e) => setFormState((prev) => ({ ...prev, caption: e.target.value }))}
                  placeholder="Write your main hook, bullet points, and call to action..."
                />
              </div>

              <div className="cf-modal__footer">
                <button
                  type="button"
                  className="cf-btn cf-btn--ghost"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="cf-btn cf-btn--primary">
                  <Sparkles size={15} />
                  <span>{editingPostId ? 'Save Changes' : 'Save Content'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="cf-toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  )
}

export default App
