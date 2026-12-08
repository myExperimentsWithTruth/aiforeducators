/**
 * Which shelf an artefact belongs on. 'material' is how the session ran and
 * how the thing was made; 'output' is what came out of it. Sessions that set
 * no group render as a single list, unchanged.
 */
export type ArtefactGroup = 'material' | 'output'

export type Artefact = {
  kind: string
  title: string
  blurb: string
  href: string
  cta: string
  group?: ArtefactGroup
  /** Set for links that leave the site, so they open in a new tab. */
  external?: boolean
}

export type Session = {
  n: number
  slug: string | null
  title: string
  tag: string
  blurb: string
  outcome: string
  covered?: string[]
  artefacts?: Artefact[]
}

/** The base path Vite serves under. Artefacts are static files, not routes. */
export const BASE = import.meta.env.BASE_URL

export const SESSIONS: Session[] = [
  {
    n: 1,
    slug: 'session-1',
    title: 'Foundations and landscape',
    tag: 'A shared mental model of AI, and how to ask for what you want.',
    blurb:
      'A shared mental model of AI, prompting with Context, Role, Task and Format, the tool landscape, and responsible-use guardrails.',
    outcome: 'You can prompt well and know where AI fits.',
    covered: [
      'A working mental model of what AI is and what it is not.',
      'Prompting with Context, Role, Task and Format.',
      'The tool landscape, covered evenhandedly rather than sold.',
      'Responsible use: what to share, what to verify, what you own.',
    ],
    artefacts: [
      {
        kind: 'Slides',
        title: 'The Session 1 deck',
        blurb:
          'The full slide deck as it ran in the room, from the mental model through prompting to the landscape and guardrails.',
        href: `${BASE}session-1/deck.html`,
        cta: 'View the deck',
      },
      {
        kind: 'One-pager',
        title: 'The key takeaway card',
        blurb:
          'The single sheet worth keeping: the Context, Role, Task, Format prompt pattern and the pattern map, on one page.',
        href: `${BASE}session-1/takeaway-card.html`,
        cta: 'View the takeaway card',
      },
      {
        kind: 'Hands-on',
        title: 'Try it on WhatsApp',
        blurb:
          'Prompts to copy on your phone: turn a photo of yourself into a magazine cover, a course poster or a comic with Meta AI on WhatsApp, first the lazy way, then the full ask, then pushing back.',
        href: `${BASE}session-1/whatsapp-photo.html`,
        cta: 'Open the prompts',
      },
    ],
  },
  {
    n: 2,
    slug: 'session-2',
    title: 'Grounded material with NotebookLM',
    tag: 'Your own readings in, cited and verifiable material out.',
    blurb:
      'Turn your own readings and course PDFs into grounded, low-hallucination material: the prompting foundations and the course-building workflow.',
    outcome: 'Prompts that build real teaching content from your sources.',
    covered: [
      'What grounding is, and why a prompt cannot replicate it.',
      'Two tools, two jobs: where a chat assistant ends and NotebookLM begins.',
      'Decomposing the work so quality holds across a long build.',
      'Verifying a citation, every time, before you rely on it.',
    ],
    artefacts: [
      {
        kind: 'Case study',
        title: 'Inventing a course with AI',
        blurb:
          'The worked example the session is built around: a full course invented from nothing, grounded in real sources, with the wrong turns left in.',
        href: `${BASE}session-2/case-study.html`,
        cta: 'View the case study',
      },
      {
        kind: 'Run sheet',
        title: 'The class run sheet',
        blurb:
          'The live build, step by step: write the objectives, find the research, draft the outline, gather sources, then consolidate and ground it.',
        href: `${BASE}session-2/run-sheet.html`,
        cta: 'View the run sheet',
      },
      {
        kind: 'One-pager',
        title: 'The key takeaways',
        blurb:
          'The single sheet worth keeping: what grounding is, which tool does which job, and why a citation is only worth as much as your check of it.',
        href: `${BASE}session-2/takeaways.html`,
        cta: 'View the takeaways',
      },
    ],
  },
  {
    n: 3,
    slug: 'session-3',
    title: 'Grounded course-building with NotebookLM',
    tag: 'From the prompts to a full course, grounded and cited.',
    blurb:
      'Run the prompts to build a full course from your sources, then ground and explore it in NotebookLM: study guides, quizzes, flashcards and audio, all cited.',
    outcome: 'A complete course, grounded and verifiable.',
    covered: [
      'Running the eight prompts, and reading what each one gives back.',
      'Loading the result into NotebookLM: Sources, Chat and Studio.',
      'Generating study guides, quizzes, flashcards and audio from your own sources.',
      'Checking a citation against its source before you trust the output.',
    ],
    artefacts: [
      {
        kind: 'Build log',
        title: 'How the course was built',
        blurb:
          'All eight prompts, each shown with the output it produced. The whole course, prompt by prompt, with the working left in.',
        href: `${BASE}session-3/build-log.html`,
        cta: 'View the build log',
        group: 'material',
      },
      {
        kind: 'Walkthrough',
        title: 'The NotebookLM ecosystem',
        blurb:
          'What Sources, Chat and Studio each do, then the nine-step live scenario as it ran: from loading the pack to the audio overview.',
        href: `${BASE}session-3/notebooklm-ecosystem.html`,
        cta: 'View the walkthrough',
        group: 'material',
      },
      {
        kind: 'Course pack',
        title: 'Introduction to Food Safety',
        blurb:
          'The finished article: the complete course pack the prompts produced, and the material loaded into NotebookLM.',
        href: `${BASE}session-3/course-pack.html`,
        cta: 'View the course pack',
        group: 'output',
      },
      {
        kind: 'Gemini chat',
        title: 'The chat, in full',
        blurb:
          'The shared Gemini conversation behind the build: every prompt and every response, exactly as it happened.',
        href: 'https://share.gemini.google/wZUBqJrERVIM',
        cta: 'Open the Gemini chat',
        group: 'output',
        external: true,
      },
      {
        kind: 'Canvas',
        title: 'The Gemini canvas',
        blurb:
          'The canvas the course was drafted on, shared as it stands. The working surface behind the finished pack.',
        href: 'https://gemini.google.com/share/3e67edcce3f0?skid=908fb7d7-a590-4721-82bb-f220b979718f',
        cta: 'Open the canvas',
        group: 'output',
        external: true,
      },
    ],
  },
  {
    n: 4,
    slug: 'session-4',
    title: 'Communication and reports',
    tag: 'From raw notes to a funded Detailed Project Report.',
    blurb:
      'Using AI to find a fundable thrust area, speak the funding agency’s language, and turn raw notes into a structured Detailed Project Report.',
    outcome: 'A proposal-writing workflow you can reuse for any funding call.',
    covered: [
      'Finding a thrust area where agency priorities, literature gaps and your expertise meet.',
      'Building a reusable alignment guide from a funding agency’s own initiative.',
      'Turning raw, messy notes into a structured Detailed Project Report.',
      'Verifying every figure, citation and claim before it reaches a proposal.',
    ],
    artefacts: [
      {
        kind: 'Run sheet',
        title: 'The instructor run sheet',
        blurb:
          'The live delivery script for the whole session, timed and in order, with every Gemini prompt written out in Context, Role, Task, Format, and a cue for what to point at on screen.',
        href: `${BASE}session-4/run-sheet.html`,
        cta: 'View the run sheet',
      },
      {
        kind: 'Worked example',
        title: 'Finding the thrust area',
        blurb:
          'How to use Gemini to scan real agency calls, literature gaps and funded projects, and land on a fundable theme that matches your expertise.',
        href: `${BASE}session-4/thrust-areas.html`,
        cta: 'View the walkthrough',
      },
      {
        kind: 'Worked example',
        title: 'Speaking the agency’s language',
        blurb:
          'Research one agency initiative in depth, distil it into a reusable alignment guide, then use that guide to align any proposal to its objectives.',
        href: `${BASE}session-4/alignment.html`,
        cta: 'View the walkthrough',
      },
      {
        kind: 'Worked example',
        title: 'Drafting the DPR',
        blurb:
          'A full fictitious Detailed Project Report built section by section from raw notes: objectives, methodology, budget and outcomes, refined iteratively.',
        href: `${BASE}session-4/dpr-drafting.html`,
        cta: 'View the walkthrough',
      },
    ],
  },
  {
    n: 5,
    // Hidden for now: a null slug shows the session as "Not yet run" with no page.
    // To publish again, set slug to 'session-5' and move unpublished/session-5
    // back to public/session-5.
    slug: null,
    title: 'Video and graphical abstracts',
    tag: 'Making your research travel: a video abstract and a graphical abstract, built safely with Gemini.',
    blurb:
      'Turn a finding into a two-minute video abstract and a single-image graphical abstract with Gemini, keeping your data and IP out of the chat.',
    outcome: 'A video abstract and a graphical abstract you can make for your own paper.',
    covered: [
      'Writing a video-abstract script and storyboard, then recording the narration and building the visuals yourself.',
      'Designing a graphical abstract: the one message, the layout and flow, the icons and a colourblind-safe palette, then the image in your own tool.',
      'Letting the model ask for what it needs, and using a fresh reviewer pass to lift the draft against the journal’s own criteria.',
      'Keeping data and IP out of the chat: placeholder in, real values out. Session 1’s guardrails go deeper.',
    ],
    artefacts: [
      {
        kind: 'One-pager',
        title: 'The session on one page',
        blurb:
          'The whole session on a single sheet: both techniques, the ready-to-paste prompts, and the safe-sharing checklist that runs through them.',
        href: `${BASE}session-5/overview.html`,
        cta: 'View the one-pager',
      },
      {
        kind: 'Walkthrough',
        title: 'Video abstracts, end to end',
        blurb:
          'Six steps from a plain summary to a finished two-minute video-abstract script and storyboard: brainstorm the angle, lock the venue spec, storyboard, script, then a reviewer pass. Every prompt is ready to paste.',
        href: `${BASE}session-5/video-abstract.html`,
        cta: 'View the walkthrough',
      },
      {
        kind: 'Walkthrough',
        title: 'Graphical abstracts, end to end',
        blurb:
          'Design a single-image graphical abstract the same way: nail the one message, fit the journal’s spec, choose the layout, set the visual flow, then the icons and a colourblind-safe palette, with a reviewer pass to finish.',
        href: `${BASE}session-5/graphical-abstract.html`,
        cta: 'View the walkthrough',
      },
    ],
  },
]

export const PILLARS = [
  {
    title: 'Capability, not tools',
    body: 'Prompting, grounding, agents and patterns: the ideas that outlast any single product.',
  },
  {
    title: 'Judgement over hype',
    body: 'Where AI helps, where it fails, and how to verify, so the output is safe to use.',
  },
  {
    title: 'Hands-on, always',
    body: 'You do every step yourself, on your own material, in the session.',
  },
]
