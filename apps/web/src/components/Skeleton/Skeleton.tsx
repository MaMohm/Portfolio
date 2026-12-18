import './_skeleton.scss'

export function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton-box skeleton-card__media" />
      <div className="skeleton-card__body">
        <div className="skeleton-box skeleton-card__line skeleton-card__line--lg" />
        <div className="skeleton-box skeleton-card__line skeleton-card__line--md" />
        <div className="skeleton-box skeleton-card__line skeleton-card__line--sm" />
      </div>
    </div>
  )
}

export function PageSkeleton() {
  return (
    <div className="container page-skeleton" role="status" aria-busy="true">
      <span className="sr-only">Loading…</span>
      <div className="skeleton-box page-skeleton__title" />
      <div className="page-skeleton__grid">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </div>
  )
}
