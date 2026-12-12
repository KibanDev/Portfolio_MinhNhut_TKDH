import {
  BrainCircuit,
  Code2,
  Compass,
  Database,
  Eye,
  Flame,
  GraduationCap,
  Layers,
  ScanSearch,
  Server,
  Target,
  Wrench,
  type LucideProps,
} from 'lucide-react'
import type { IconKey } from '@/data/types'

const map = {
  code: Code2,
  brain: BrainCircuit,
  server: Server,
  database: Database,
  wrench: Wrench,
  flame: Flame,
  scan: ScanSearch,
  graduation: GraduationCap,
  target: Target,
  eye: Eye,
  compass: Compass,
  layers: Layers,
} satisfies Record<IconKey, unknown>

export function Icon({ name, ...props }: { name: IconKey } & LucideProps) {
  const Cmp = map[name]
  return <Cmp aria-hidden {...props} />
}
