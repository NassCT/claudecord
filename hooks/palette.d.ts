type Hex = `#${string}`

export type VariantName = 'light' | 'ash' | 'dark' | 'onyx'

export type Variant = {
  mode: 'light' | 'dark'
  anchors: { 'surface-0': Hex; 'text-primary': Hex } & Partial<
    Record<'surface-1' | 'surface-2' | 'surface-3' | 'text-secondary' | 'text-muted', Hex>
  >
  bubble: { bg: Hex; text: Hex }
}

export declare const ROLES: Record<'accent' | 'danger' | 'success' | 'warning' | 'pro', Hex>
export declare const VARIANTS: Record<VariantName, Variant>
export declare const GIT: Record<'added' | 'removed' | 'modified' | 'merged' | 'closed' | 'conflicting' | 'draft', Hex>
