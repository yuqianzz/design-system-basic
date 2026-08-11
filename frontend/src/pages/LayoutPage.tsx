import { PageScaffold } from '../app/layout/PageScaffold'

const cardClassName =
  'rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface)] p-5 shadow-[var(--ds-shadow-sm)]'

const layoutSectionClassName =
  'space-y-4 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-default)] bg-[var(--ds-bg-surface-muted)] p-5 shadow-[var(--ds-shadow-sm)]'

export function LayoutPage() {
  return (
    <PageScaffold
      title="Layout"
      subtitle="Example grid layouts showing card arrangements from one to four cards per row."
    >
      <div className="space-y-6">
        <section className={layoutSectionClassName}>
          <h2 className="ds-typography-heading-3">Featured and Supporting Layout</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <article className={cardClassName + ' md:col-span-2'}>
              <h3 className="ds-typography-heading-4">Featured Card</h3>
              <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
                Use a wider card to prioritize key metrics, then place secondary cards beside it.
              </p>
            </article>
            <article className={cardClassName}>
              <h3 className="ds-typography-heading-4">Supporting Card</h3>
              <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
                Secondary content works well in a narrower column.
              </p>
            </article>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <article className={cardClassName}>
              <h3 className="ds-typography-heading-4">Supporting Card</h3>
              <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
                Secondary content works well in a narrower column.
              </p>
            </article>
            <article className={cardClassName + ' md:col-span-2'}>
              <h3 className="ds-typography-heading-4">Featured Card</h3>
              <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
                Use a wider card to prioritize key metrics, then place secondary cards beside it.
              </p>
            </article>
          </div>
        </section>

        <section className={layoutSectionClassName}>
          <h2 className="ds-typography-heading-3">Asymmetric Layout</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:grid-rows-2">
            <article className={cardClassName + ' md:col-span-2 md:row-span-2'}>
              <h3 className="ds-typography-heading-4">Tall Insight Card</h3>
              <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
                Combine row and column spans to create visual hierarchy in dense layouts.
              </p>
            </article>
            <article className={cardClassName + ' md:col-span-2'}>
              <h3 className="ds-typography-heading-4">Top Right Summary</h3>
              <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
                Priority KPI and short summary for quick scanning.
              </p>
            </article>
            <article className={cardClassName + ' md:col-span-2'}>
              <h3 className="ds-typography-heading-4">Bottom Right Trend</h3>
              <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
                Use this slot for trend direction, risk, or status changes.
              </p>
            </article>
          </div>
        </section>

        <section className={layoutSectionClassName}>
          <h2 className="ds-typography-heading-3">Three-Column Layout</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <article className={cardClassName}>
              <h3 className="ds-typography-heading-4">Column 1</h3>
              <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
                Use this column for overview metrics or highlights.
              </p>
            </article>
            <article className={cardClassName}>
              <h3 className="ds-typography-heading-4">Column 2</h3>
              <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
                Place supporting analysis or secondary content here.
              </p>
            </article>
            <article className={cardClassName}>
              <h3 className="ds-typography-heading-4">Column 3</h3>
              <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
                Reserve the third column for actions, notes, or status.
              </p>
            </article>
          </div>
        </section>

        <section className={layoutSectionClassName}>
          <h2 className="ds-typography-heading-3">Four-Column Layout</h2>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
            <article className={cardClassName}>
              <h3 className="ds-typography-heading-4">Card 1</h3>
              <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
                First card in a four-column row.
              </p>
            </article>
            <article className={cardClassName}>
              <h3 className="ds-typography-heading-4">Card 2</h3>
              <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
                Second card for balanced side-by-side content.
              </p>
            </article>
            <article className={cardClassName}>
              <h3 className="ds-typography-heading-4">Card 3</h3>
              <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
                Third card to complete the grid rhythm.
              </p>
            </article>
            <article className={cardClassName}>
              <h3 className="ds-typography-heading-4">Card 4</h3>
              <p className="ds-typography-body mt-2 text-[var(--ds-text-secondary)]">
                Fourth card in the same row on large screens.
              </p>
            </article>
          </div>
        </section>
      </div>
    </PageScaffold>
  )
}
