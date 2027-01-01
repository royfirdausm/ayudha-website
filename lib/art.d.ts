import type { SceneConfig, Thumb, VignetteItem } from './types'
export const C: Record<string, string>
export const ART: Record<string, () => string>
export function artKeys(): string[]
export function art(key: string): string
export function vig(items: VignetteItem[], bg?: string): string
export function truck(): string
export function scene(o: SceneConfig & { W: number; H: number; L: number; R: number; [k: string]: unknown }): string
export function sceneSvg(cfg: SceneConfig, par?: string): string
export function thumb(t: Thumb): string
