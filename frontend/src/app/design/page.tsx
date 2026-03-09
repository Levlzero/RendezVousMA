import { notFound } from "next/navigation";
import { Button, Input, Badge, Avatar, Card, ServiceCard } from "@/components/ui";

// Page réservée au développement — inaccessible en production
export default function DesignPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <DesignContent />;
}

const MOCK_PROVIDERS = [
  {
    id: 1,
    name: "Fatima Zahra",
    businessName: "Salon Nour",
    specialty: "Coiffure & Soin",
    city: "Casablanca",
    neighborhood: "Maarif",
    photo: null,
    rating: 4.8,
    totalReviews: 124,
    minPrice: 80,
    maxPrice: 250,
    homeSessions: true,
    isProBadge: true,
  },
  {
    id: 2,
    name: "Sara Bennani",
    businessName: "Studio Lumière",
    specialty: "Shooting Photo & Vidéo",
    city: "Rabat",
    neighborhood: "Agdal",
    photo: null,
    rating: 4.6,
    totalReviews: 58,
    minPrice: 400,
    maxPrice: 1200,
    homeSessions: false,
    isProBadge: false,
  },
  {
    id: 3,
    name: "Yasmine El Khatib",
    businessName: "Bien-être & Massage",
    specialty: "Massage & Relaxation",
    city: "Casablanca",
    neighborhood: "Anfa",
    photo: null,
    rating: 4.9,
    totalReviews: 203,
    minPrice: 200,
    maxPrice: 500,
    homeSessions: true,
    isProBadge: true,
  },
];

function DesignContent() {
  return (
    <div className="min-h-screen bg-[var(--color-surface)] p-8">
      <div className="max-w-4xl mx-auto space-y-12">

        {/* En-tête */}
        <header>
          <h1 className="text-3xl font-bold text-[var(--color-text)] tracking-tight">
            Design System — RendezVous.ma
          </h1>
          <p className="text-[var(--color-text-secondary)] mt-1.5">
            Direction : <em>Papier chaud</em> · Palette : Zellige + Argan + Médina
          </p>
        </header>

        {/* ── Palette ── */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-[var(--color-text)]">Palette</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { name: "Zellige (brand)", bg: "#2D7A4F", text: "white" },
              { name: "Médina (accent)", bg: "#C4622D", text: "white" },
              { name: "Argan (surface)", bg: "#FAFAF7", text: "#1C2B20", border: true },
              { name: "Encre (texte)",   bg: "#1C2B20", text: "white" },
            ].map((swatch) => (
              <div
                key={swatch.name}
                className={`rounded-xl p-4 h-20 flex items-end ${swatch.border ? "border border-[var(--color-border)]" : ""}`}
                style={{ backgroundColor: swatch.bg }}
              >
                <span className="text-xs font-medium" style={{ color: swatch.text }}>
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Boutons ── */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-[var(--color-text)]">Boutons</h2>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Réserver maintenant</Button>
            <Button variant="secondary">Voir le profil</Button>
            <Button variant="ghost">Annuler</Button>
            <Button variant="destructive">Supprimer</Button>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button size="sm" variant="primary">Petit</Button>
            <Button size="md" variant="primary">Moyen</Button>
            <Button size="lg" variant="primary">Grand</Button>
            <Button variant="primary" loading>Chargement...</Button>
            <Button variant="primary" disabled>Désactivé</Button>
          </div>
        </section>

        {/* ── Champs ── */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-[var(--color-text)]">Champs</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Ville ou quartier" placeholder="Ex : Casablanca, Maarif…" />
            <Input label="Téléphone" placeholder="+212 6 00 00 00 00" prefix="📱" />
            <Input label="Email" placeholder="vous@email.com" hint="Nous n'envoyons pas de spam." />
            <Input label="Mot de passe" placeholder="••••••••" type="password" error="Mot de passe trop court (min. 8 caractères)" />
          </div>
        </section>

        {/* ── Badges ── */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-[var(--color-text)]">Badges</h2>
          <div className="flex flex-wrap gap-2">
            <Badge variant="brand" dot>Disponible</Badge>
            <Badge variant="accent" dot>Pro</Badge>
            <Badge variant="success" dot>Confirmé</Badge>
            <Badge variant="warning" dot>En attente</Badge>
            <Badge variant="error" dot>Annulé</Badge>
            <Badge variant="neutral">Coiffure</Badge>
            <Badge variant="neutral">Massage</Badge>
            <Badge variant="neutral">Shooting photo</Badge>
          </div>
        </section>

        {/* ── Avatars ── */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-[var(--color-text)]">Avatars</h2>
          <div className="flex items-end gap-3">
            <Avatar name="Fatima Zahra" size="xs" />
            <Avatar name="Sara Bennani" size="sm" />
            <Avatar name="Yasmine El Khatib" size="md" />
            <Avatar name="Mohamed Alami" size="lg" />
            <Avatar name="Kenza Fassi" size="xl" />
          </div>
        </section>

        {/* ── Card générique ── */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-[var(--color-text)]">Card</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Card>
              <h3 className="font-semibold text-[var(--color-text)]">RDV du jour</h3>
              <p className="text-sm text-[var(--color-text-secondary)] mt-1">3 rendez-vous confirmés</p>
            </Card>
            <Card hoverable>
              <h3 className="font-semibold text-[var(--color-text)]">Card avec hover</h3>
              <p className="text-sm text-[var(--color-text-secondary)] mt-1">Passez la souris pour voir l'effet</p>
            </Card>
          </div>
        </section>

        {/* ── ServiceCard ── */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-[var(--color-text)]">ServiceCard (carte prestataire)</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MOCK_PROVIDERS.map((p) => (
              <ServiceCard key={p.id} provider={p} />
            ))}
          </div>
        </section>

        {/* ── Typographie ── */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[var(--color-text)]">Typographie</h2>
          <div className="space-y-2">
            <p className="text-3xl font-bold text-[var(--color-text)]">Titre principal</p>
            <p className="text-xl font-semibold text-[var(--color-text)]">Titre de section</p>
            <p className="text-base text-[var(--color-text)]">Texte principal — lisible et chaleureux</p>
            <p className="text-sm text-[var(--color-text-secondary)]">Texte secondaire — informations de support</p>
            <p className="text-xs text-[var(--color-text-tertiary)]">Texte tertiaire — métadonnées, labels</p>
            <p className="text-xs text-[var(--color-text-muted)]">Texte désactivé / placeholder</p>
          </div>
        </section>

      </div>
    </div>
  );
}
