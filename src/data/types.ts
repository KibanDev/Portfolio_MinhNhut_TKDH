/** A string available in both supported languages. */
export type Localized = { en: string; vi: string }
export type Lang = keyof Localized

export type IconKey =
  | 'code'
  | 'brain'
  | 'server'
  | 'database'
  | 'wrench'
  | 'flame'
  | 'scan'
  | 'graduation'
  | 'target'
  | 'eye'
  | 'compass'
  | 'layers'

export interface Screenshot {
  /** Path under /public, e.g. "/images/projects/fire-detection/dashboard.webp". Leave undefined to show a placeholder. */
  src?: string
  caption: Localized
}

/** A verified result, quoted exactly as confirmed (e.g. from the CV). Never estimate or round differently. */
export interface KeyResult {
  /** Display value, e.g. "92.44%". */
  value: string
  /** Metric name, e.g. "mAP@50". */
  metric: string
  /** Context exactly as known, e.g. "YOLO11n · Dataset 1". Leave undefined if the source does not state it. */
  context?: Localized
}

export interface Project {
  slug: string
  index: string
  title: Localized
  subtitle: Localized
  summary: Localized
  /** "verified": content confirmed by the owner. "pending": planned scope, must be confirmed before shown as done. */
  status: 'verified' | 'pending'
  /** e.g. { en: '07/2026 — Present', vi: '07/2026 — Hiện tại' } */
  period?: Localized
  /** e.g. AI Developer — Personal Project */
  role?: Localized
  accent: 'fire' | 'plate'
  cover?: string
  stack: string[]
  highlights: Localized[]
  features: Localized[]
  repoUrl?: string
  demoVideoUrl?: string
  details: {
    problem: Localized
    objectives: Localized[]
    architecture: { label: Localized; detail: Localized }[]
    dataset: Localized
    models: Localized
    pipeline: Localized[]
    metrics: { name: string; description: Localized }[]
    /** Fill only with real, verified numbers. Empty = "results pending" state. */
    results: KeyResult[]
    screenshots: Screenshot[]
    challenges: Localized[]
    future: Localized[]
  }
}
