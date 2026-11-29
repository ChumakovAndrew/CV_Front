import { Bug, CircleDot, ClipboardList, GitBranch, GitCommitHorizontal, Rocket, Sparkles } from 'lucide-react'
import type { UpdateFields, UpdateIcon } from '../data/api'

export const updateIcons = {
  branch: { Icon: GitBranch, label: 'Гілка' },
  commit: { Icon: GitCommitHorizontal, label: 'Коміт' },
  release: { Icon: Rocket, label: 'Реліз' },
  task: { Icon: ClipboardList, label: 'Задача' },
  fix: { Icon: Bug, label: 'Виправлення' },
  improvement: { Icon: Sparkles, label: 'Покращення' },
} satisfies Record<UpdateIcon, { Icon: typeof GitBranch; label: string }>

export function timelineIcon(category: UpdateFields['category'], icon?: UpdateIcon | null) {
  if (icon && Object.hasOwn(updateIcons, icon)) return updateIcons[icon].Icon
  return category === 'working' ? CircleDot : GitCommitHorizontal
}
