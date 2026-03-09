# RendezVous.ma — Design System

## Direction
**"Papier chaud"** — Le salon de quartier organisé en application.
Surfaces comme des fiches de RDV posées sur un bureau en bois clair.
Pas clinique (Doctolib blanc), pas luxueux (spa premium). Local, accessible, chaleureux.

## Intention
- **Prestataire** : ouvre l'app entre deux clients, veut voir ses RDV du jour d'un coup d'œil
- **Client** : cherche un prestataire de confiance près de chez elle, veut voir des photos et réserver

## Palette

| Token | Valeur | Usage |
|-------|--------|-------|
| `--color-zellige-500` | `#2D7A4F` | Brand principal (vert riad, vivant) |
| `--color-medina-500` | `#C4622D` | Accent terracotta (CTA secondaire, urgence) |
| `--color-argan-100` | `#FAFAF7` | Surface de base (blanc cassé chaud) |
| `--color-argan-200` | `#F2F1EC` | Surface surélevée (cards) |
| `--color-argan-300` | `#E8E6DF` | Surface hover / active |
| `--color-argan-400` | `#D8D5CB` | Bordures douces |
| `--color-ink-900` | `#1C2B20` | Texte principal (vert très sombre) |
| `--color-ink-700` | `#3D5244` | Texte secondaire |
| `--color-ink-500` | `#6B7F70` | Texte tertiaire |
| `--color-ink-300` | `#9BAAA0` | Texte muted / placeholder |

## Profondeur
**Ombres douces** (papier posé sur une surface) — jamais de borders-only (trop froid), jamais dramatique.
```
--shadow-sm :  0 1px 2px  rgba(28,43,32, 0.06)
--shadow-md :  0 2px 8px  rgba(28,43,32, 0.08)
--shadow-lg :  0 4px 16px rgba(28,43,32, 0.10)
```
Les ombres utilisent la teinte encre-verte (pas noir pur) pour rester dans la chaleur du design.

## Typographie
- **FR** : Plus Jakarta Sans — humaniste, chaud, lisible en grand et petit
- **AR** : Cairo / Noto Sans Arabic (système) — activé via `[dir="rtl"]`
- Échelle : 3xl bold (titres) → xl semibold → base → sm → xs

## Rayons
```
--radius-sm  : 4px   (inputs, badges)
--radius-md  : 8px   (boutons)
--radius-lg  : 12px  (cards)
--radius-xl  : 16px  (modales)
```

## Espacement
Base **4px**. Grille : 4, 8, 12, 16, 20, 24, 32, 40, 48, 64.

## Composants construits

### Button
- Variants : `primary` (zellige), `secondary` (argan), `ghost`, `destructive`
- Sizes : `sm` (h-8), `md` (h-10), `lg` (h-12)
- États : hover, active (scale 0.98), disabled, loading (spinner)

### Input
- Label + hint + error intégrés
- Prefix/suffix pour icônes ou unités
- Focus ring zellige, error ring rouge
- Fond `--color-surface-input` (légèrement plus sombre = "creusé")

### Badge
- Variants : brand, accent, success, warning, error, neutral
- Sizes : sm, md
- Option `dot` pour indicateur de statut

### Avatar
- Sizes : xs à xl
- Fallback initiales avec couleur déterministe par nom
- Support `src` pour photo réelle

### Card
- Padding : none / sm / md / lg
- Option `hoverable` pour shadow transition

### ServiceCard
- Photo portfolio 4/3 avec hover scale
- Badges superposés (Pro, Domicile)
- Avatar + nom salon + spécialité
- Note étoiles + localisation + prix "À partir de X MAD"

## Signature
**Créneau strips** (à implémenter en Incrément 7) — plages horaires en bandes horizontales chaudes,
comme un agenda papier de salon. Pas une grille calendrier abstraite.

## À éviter
- Gradients décoratifs
- Borders épaisses visibles
- Blanc pur (#ffffff) comme surface principale
- Plusieurs couleurs d'accent
- Glassmorphism ou animations lourdes
