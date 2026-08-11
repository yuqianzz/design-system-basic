# Design System Guide

This guide is the working reference for future product design and development in this frontend. It explains the public token contract, component usage rules, and the quality checks expected before merging design-system changes.

## Principles

- Use semantic tokens, not raw values, in product UI. Product code should say what a value means, such as `--ds-bg-surface` or `--ds-text-secondary`, instead of where it came from.
- Build with existing components first. Prefer Button, Tag, Table, SideNav, TopNav, and typography utilities before adding page-specific UI.
- Keep imported design-source palettes as reference data. `DesignTokens.json` is useful for tracing imported values, but runtime code should use the public `--ds-*` CSS contract.
- Promote a new token only when the value has shared meaning across multiple surfaces. One-off values should stay local until a real pattern appears.
- Do not use raw colors, private source variables, or compatibility aliases in product code.

## Token Usage

The canonical runtime API is CSS variables named `--ds-*`, declared in `src/design-system/styles/tokens.css`.

Use background tokens for surfaces and fills:

```css
.panel {
  background: var(--ds-bg-surface);
}
```

Use text and border tokens for readable UI structure:

```css
.panel {
  color: var(--ds-text-primary);
  border: 1px solid var(--ds-border-default);
}
```

Use spacing, radius, and shadow tokens for repeated layout details:

```css
.panel {
  padding: var(--ds-space-4);
  border-radius: var(--ds-radius-md);
  box-shadow: var(--ds-shadow-sm);
}
```

Tailwind arbitrary values should still point at `--ds-*`:

```tsx
<div className="rounded-[var(--ds-radius-md)] bg-[var(--ds-bg-surface)] text-[var(--ds-text-primary)]" />
```

Use status tokens only for status meaning:

```css
.success {
  background: var(--ds-status-positive-background);
  color: var(--ds-status-positive-text);
  border-color: var(--ds-status-positive-border);
}
```

Use brand tokens sparingly for brand emphasis, not generic decoration:

```css
.brand-accent {
  color: var(--ds-brand-primary);
}
```

## Typography

Use typography utility classes for product text styles:

- `.ds-typography-heading-1`
- `.ds-typography-heading-2`
- `.ds-typography-heading-3`
- `.ds-typography-heading-4`
- `.ds-typography-body`
- `.ds-typography-label`
- `.ds-typography-label-sm`
- `.ds-typography-digit`

Example:

```tsx
<h1 className="ds-typography-heading-1 text-[var(--ds-text-primary)]">Dashboard</h1>
<p className="ds-typography-body text-[var(--ds-text-secondary)]">Latest updates</p>
```

## Components

Button:

- Use for product actions.
- `variant`: `primary | secondary | link`.
- `size`: `regular | small`.
- `pattern`: `text-icon | icon-only`.
- `icon-only` buttons require an accessible label.

```tsx
<Button variant="primary" startIcon={<Plus size={16} />}>
  Add update
</Button>
```

Tag:

- Use for compact non-interactive labels.
- `status`: `positive | warning | danger | info`.
- Map critical product states to `danger` unless a more specific status token is added.

Table:

- Use for structured, scannable records.
- Keep row actions and state labels inside existing Table extension points before adding local table UI.

SideNav and TopNav:

- Use for shell navigation and page context.
- Keep labels short and action icons accessible with `ariaLabel`.

## Adding Tokens

1. Add or update the public `--ds-*` token in `src/design-system/styles/tokens.css`.
2. Use a semantic name based on product meaning, not source palette structure.
3. Update token validation tests when the public contract intentionally changes.
4. Use the new token in at least one real design-system or product surface.
5. Do not add compatibility aliases.

## Adding Component Variants

1. Check whether an existing prop, token, or composition pattern already covers the need.
2. Add the smallest variant that represents a stable repeated behavior.
3. Keep variant names product-agnostic.
4. Update component tests and any showcase page that demonstrates the variant.

## Quality Gates

Run before merging token or component changes:

```bash
npm run tokens:validate
npm run lint
npm test
npm run build
```

Token changes should not skip `npm run tokens:validate`.
