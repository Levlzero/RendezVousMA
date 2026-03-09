import Image from "next/image";
import { Badge } from "./Badge";
import { Avatar } from "./Avatar";

interface ServiceCardProps {
  provider: {
    id: number;
    name: string;
    businessName: string;
    specialty: string;
    city: string;
    neighborhood?: string;
    photo?: string | null;
    rating?: number;
    totalReviews?: number;
    minPrice?: number;
    maxPrice?: number;
    homeSessions?: boolean;
    isProBadge?: boolean;
  };
  onClick?: () => void;
}

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <span className="flex items-center gap-1" aria-label={`Note : ${rating.toFixed(1)} sur 5 (${count} avis)`}>
      <svg aria-hidden="true" className="w-3.5 h-3.5 text-amber-400 shrink-0" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
      <span aria-hidden="true" className="text-xs font-semibold text-[var(--color-text)]">
        {rating.toFixed(1)}
      </span>
      <span aria-hidden="true" className="text-xs text-[var(--color-text-tertiary)]">
        ({count})
      </span>
    </span>
  );
}

function HomeIcon() {
  return (
    <svg aria-hidden="true" className="w-3 h-3" viewBox="0 0 20 20" fill="currentColor">
      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
    </svg>
  );
}

export function ServiceCard({ provider, onClick }: ServiceCardProps) {
  const {
    name, businessName, specialty, city, neighborhood,
    photo, rating, totalReviews, minPrice, maxPrice,
    homeSessions, isProBadge,
  } = provider;

  const hasRating = rating != null && totalReviews != null && totalReviews > 0;
  const hasPrice  = minPrice != null || maxPrice != null;

  return (
    <article
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onClick?.(); }}
      tabIndex={onClick ? 0 : undefined}
      role={onClick ? "button" : undefined}
      aria-label={`Voir le profil de ${businessName}`}
      className="group bg-[var(--color-surface-raised)] rounded-xl border border-[var(--color-border)] shadow-[var(--shadow-sm)] overflow-hidden cursor-pointer transition-shadow duration-150 hover:shadow-[var(--shadow-md)] focus-visible:outline-2 focus-visible:outline-[var(--color-border-focus)] focus-visible:outline-offset-2"
    >
      {/* ── Photo portfolio 4/3 ── */}
      <div className="relative aspect-[4/3] bg-[var(--color-argan-300)] overflow-hidden">
        {photo ? (
          <Image
            src={photo}
            alt={`Portfolio de ${businessName}`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg aria-hidden="true" className="w-12 h-12 text-[var(--color-argan-400)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}

        {/* Badges superposés */}
        <div className="absolute top-2.5 left-2.5 flex gap-1.5">
          {isProBadge && <Badge variant="accent" size="sm">⭐ Pro</Badge>}
          {homeSessions && (
            <Badge variant="brand" size="sm">
              <HomeIcon />
              Domicile
            </Badge>
          )}
        </div>
      </div>

      {/* ── Infos ── */}
      <div className="p-3.5">
        <div className="flex items-start gap-2.5">
          <Avatar src={null} name={name} size="sm" className="mt-0.5 shrink-0" />

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-[var(--color-text)] text-sm leading-tight truncate">
              {businessName}
            </h3>
            <p className="text-xs text-[var(--color-text-tertiary)] mt-0.5 truncate">
              {specialty}
            </p>
          </div>
        </div>

        <div className="h-px bg-[var(--color-border)] my-3" />

        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            {hasRating ? (
              <StarRating rating={rating!} count={totalReviews!} />
            ) : (
              <span className="text-xs text-[var(--color-text-muted)]">Aucun avis</span>
            )}
            <span className="text-xs text-[var(--color-text-tertiary)] flex items-center gap-1">
              <svg aria-hidden="true" className="w-3 h-3 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              {neighborhood ? `${neighborhood}, ${city}` : city}
            </span>
          </div>

          {hasPrice && (
            <div className="text-right shrink-0">
              <span className="text-xs text-[var(--color-text-tertiary)]">À partir de</span>
              <p className="text-sm font-semibold text-[var(--color-text)]">
                {minPrice ?? maxPrice}{" "}
                <span className="text-xs font-normal text-[var(--color-text-tertiary)]">MAD</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
