# EchecsClub — Frontend Deep Dive

---

## 1. Project Setup & Tooling

**Vite 8 + React 19**
- Instant dev server with HMR (Hot Module Replacement)
- ES modules natively, no bundling on startup
- `@vitejs/plugin-react` for JSX transform and Fast Refresh
- Build output: optimized + hashed chunks via Rollup

**Dependencies (only 3 production packages)**
```
react ^19.2.4
react-dom ^19.2.4
react-router-dom ^7.14.0
```
No Tailwind, no Bootstrap, no UI library — everything hand-crafted.

---

## 2. Design System (src/index.css)

The entire visual language lives in CSS custom properties on `:root`.

**Color palette**
```
--navy        #0B1D3A   → main background
--surface-1   #111827   → card backgrounds
--surface-2   #1F2937   → inputs, table headers
--gold        #D4AF37   → primary accent
--gold-light  #E8C84A   → hover state of gold
--text-primary  #FFFFFF
--text-secondary #9CA3AF
--success     #10B981
--danger      #EF4444
```

**Typography**
- Font: Inter (Google Fonts), loaded via `@import`
- Scale: 11px labels → 50px hero title
- Weights: 400 (body), 500 (medium), 600 (semibold), 700 (bold), 800 (display)

**Component classes built from scratch**

*Buttons:*
- `.btn-primary` — gold gradient + drop shadow, lifts on hover
- `.btn-outline` — transparent with gold border, fills on hover
- `.btn-ghost` — subtle border, for secondary actions
- `.btn-danger` — red, for destructive actions
- `.btn-sm` / `.btn-lg` — size variants

*Cards:*
- `.card` — dark surface, rounded corners (16px), subtle border
- `.card-hover` — adds translateY(-2px) + gold glow on hover
- `.card-glass` — glassmorphism variant with backdrop-blur

*Badges:*
- `.badge-gold` / `.badge-green` / `.badge-blue` / `.badge-red` / `.badge-gray`
- Each has a dimmed background + colored border + uppercase text

*Tables:*
- Global styles: dark header, hover rows, no border-collapse artifacts
- Wrapped in `.table-wrap` for overflow + border-radius

*Forms:*
- Unified `input`, `select`, `textarea` styles
- Gold border + outer glow on focus
- Uppercase labels with letter-spacing

*Avatars:*
- `.avatar-sm` (32px) → `.avatar-xl` (72px)
- Gold gradient background, navy text, always circular

**Animations defined**
```css
fadeIn        → opacity 0→1 + translateY(8px→0)
knight-float  → vertical float with slight rotation (5s loop)
pulse-knight  → scale + opacity pulse for the glow halo
pulse-gold    → box-shadow pulse for the badge dot
```

---

## 3. Routing Architecture (src/App.jsx)

```
AuthProvider
  └── BrowserRouter
        ├── Navbar (always visible)
        └── Routes
              ├── /              → Home
              ├── /login         → Login
              ├── /register      → Register
              ├── /classement    → Classement
              ├── /tournois      → Tournois
              ├── /lecons        → Lecons
              ├── /membres       → Membres
              ├── /profile       → ProtectedRoute → Profile
              └── /admin         → ProtectedRoute(adminOnly) → Admin
```

**ProtectedRoute logic:**
```jsx
if (!user)                          → redirect /login
if (adminOnly && role !== 'admin')  → redirect /
else                                → render children
```

---

## 4. Authentication Layer (src/context/AuthContext.jsx)

**State managed:**
- `user` — object with `nom`, `email`, `role`, `membre`
- `loading` — blocks render until session check completes

**Session restore on page load:**
```
localStorage has token?
  YES → GET /api/me → setUser → setLoading(false)
  NO  → setLoading(false)
```
The `{!loading && children}` pattern prevents any flash of unauthenticated UI.

**Data normalization:**
API returns `name`, frontend uses `nom`. The mapping `{ ...data.user, nom: data.user.name }`
is done once in AuthContext, never scattered across components.

**Functions exposed via context:**
- `login(email, password)` → POST /api/login → store token → setUser
- `logout()` → POST /api/logout → remove token → setUser(null)
- `register(data)` → POST /api/register → store token → setUser

---

## 5. API Service (src/services/api.js)

Single module wrapping the native `fetch` API:

```javascript
// Auto-injects Bearer token from localStorage
// Serializes body to JSON
// Deserializes response from JSON
// Throws the error body on non-2xx responses
```

Four methods: `api.get`, `api.post`, `api.put`, `api.delete`

Every component in the app uses this — no raw `fetch` calls anywhere.

---

## 6. Navbar (src/components/Navbar.jsx + Navbar.css)

**Visual design:**
- Height: 66px, sticky top
- Background: `rgba(11,29,58,0.82)` + `backdrop-filter: blur(18px)` → glassmorphism
- Bottom border: `rgba(255,255,255,0.07)`

**Logo:**
- PNG image (chess piece with raised fist) in a 48×48 container
- Blue radial glow behind the image
- `mix-blend-mode: screen` to remove white background from PNG
- Text: "Échecs" white + "**Club**" gold `#eab308`
- Hover: container glow intensifies

**Nav links (desktop):**
- 5 links: Accueil, Classement, Tournois, Leçons, Membres
- Active state: gold color + permanent underline
- Hover: animated underline via `transform: scaleX(0→1)` on a pseudo-element
- Active detection: `useLocation()` + exact match for `/`

**User dropdown (when logged in):**
- Trigger: pill button with avatar + name + chevron icon
- Chevron rotates 180° when open (CSS transition)
- Dropdown panel: `opacity + transform: translateY + scale` animation
- Contents: header (avatar, name, role), Mon profil, Panel Admin (admin only), Déconnexion
- Outside click close: `useRef` + `useEffect` with `mousedown` listener on `document`
- Cleanup: `removeEventListener` on unmount

**Auth buttons (when logged out):**
- "Connexion" → ghost button
- "S'inscrire" → gold primary button

**Mobile (< 900px):**
- Nav links hidden, user area hidden
- Hamburger button appears (3 spans)
- Open state: spans animate to X shape (CSS transforms)
- Mobile menu: `max-height` transition from 0 → 600px for smooth slide
- Contains all nav links + user section
- Auto-closes on route change via `useEffect([location.pathname])`

---

## 7. Home Page (src/pages/Home.jsx + Home.css)

### Hero Section

**3-layer architecture:**

Layer 1 — Interactive 8×8 grid (background):
```jsx
// 64 divs in a CSS grid
// State: Set of lit cell indices
// useCallback on handlers → no recreation per render
// onMouseEnter → add to Set
// onMouseLeave → remove from Set
// lit cells get class hg-lit → neon blue glow
```

Layer 2 — Gradient overlay:
```css
radial-gradient at 20% 50% → navy, transparent
radial-gradient at 75% 50% → dark blue, transparent
linear-gradient top→bottom → subtle vignette
```

Layer 3 — Content (CSS Grid, 2 columns):

Left column — Glassmorphism card:
- `backdrop-filter: blur(20px)` + semi-transparent navy background
- Badge with animated gold pulse dot
- H1 with gradient text clip on "EchecsClub"
- Subtitle text
- 2 CTA buttons (Rejoindre + Voir tournois)
- Mini stats row (Membres / Tournois / Top ELO) — live from API

Right column — Floating logo:
- Logo PNG at 280×280px
- `animation: knight-float 5s ease-in-out infinite`
- Blue radial glow halo behind it, pulsing independently

### Stats Section
4 stat cards in a CSS grid (4 cols → 2 cols on tablet)
Each card: icon + large gold number + label
Hover: gold top border appears + card lifts

### Top 3 + Next Tournament (2-column grid)
- Top players: rank emoji + avatar + name/city + ELO
- Tournament: status badge + name + description + meta info + progress bar + CTA

### Latest Lessons (3-column grid)
- Category icon + title + excerpt + level/category badges
- Fallback static data if API returns nothing
- Each card links to `/lecons`

---

## 8. Login & Register Pages

**Shared design (Auth.css):**
- Full-height centered layout
- Chess pattern background (repeating-conic-gradient)
- Gold radial halo bottom-right
- Card: max-width 440px, `animation: fadeIn`

**Logo header:**
- 80×80 container with blue glow border
- Logo PNG with `mix-blend-mode: screen`

**Login form:**
- Email + password fields
- Loading state disables button + changes text
- Error alert on failed auth
- Test accounts hint section

**Register form:**
- Nom + email + ville + password
- Client validation: password min 6 chars
- Server errors displayed (email taken, etc.)
- On success: token stored, user set, redirect to `/`

---

## 9. Classement Page

**Podium (top 3):**
- 3 cards in flex row, ordered: 2nd left, 1st center (taller), 3rd right
- 1st place: gold border + glow shadow
- Each: avatar, name, ELO, medal emoji

**Filters bar:**
- Text search input (filters by name)
- Level buttons: Tous / Expert / Avancé / Intermédiaire / Débutant
- Active filter: gold primary button style

**Full table:**
- Columns: # / Joueur / Ville / Niveau / ELO / Membre depuis
- Top 3 rows: medal emoji instead of number
- Others: number in a gray circle
- ELO column: large gold bold text
- Niveau: colored badge

---

## 10. Tournois Page

**List view:**
- CSS grid `auto-fill minmax(320px, 1fr)`
- Each card: status badge (blue/green/red) + location + name + description + dates + participant count + progress bar + action buttons
- Progress bar: `width: (nb_participants / max_participants) * 100%`

**Detail view (replaces list on click):**
- Tournament info card with all metadata
- Matches table: Ronde / Blancs / Résultat / Noirs / Date
- Result displayed as gold badge

**Participation:**
- `POST /api/tournois/{id}/participer`
- Guards: must be logged in, tournament must be "À venir"
- Success/error feedback via alert (auto-dismisses after 3s)
- Refreshes tournament list after successful registration

---

## 11. Leçons Page

**Grid view:**
- Category icons: ♟ Ouverture, ⚔️ Tactique, ♔ Finale, ♚ Mat, 🧠 Stratégie
- Level filter buttons
- Card click → detail view

**Detail view:**
- Large category icon + level badge + category badge
- Author + date
- Content parser:
```javascript
line starts with **text** → <h3>
line starts with "- "     → <li>
line matches /^\d+\./     → <li>
empty line                → <br>
else                      → <p>
```

---

## 12. Membres Page

- CSS grid `auto-fill minmax(220px, 1fr)`
- Each card: avatar (gold gradient initial) + name + city + ELO + level badge + join date
- Search: filters by name OR city
- Level filter buttons
- Hover: card lifts + gold border glow

---

## 13. Profile Page

**Sections:**
1. Profile card — avatar XL + name + email + level badge + ELO display
2. Stats grid (3 cols) — ELO / Niveau / Ville
3. Info table — Nom / Email / Ville / Membre depuis (from `GET /api/me`)
4. Password change form:
   - 3 fields: current / new / confirm
   - Client validation: new === confirm
   - `POST /api/change-password`
   - Success: form resets + green alert
   - Error: red alert with server message
   - Loading state on button

---

## 14. Admin Panel

**Layout:**
- CSS flex: sidebar (240px) + main content (flex: 1)
- Mobile: sidebar becomes horizontal scrollable row

**Sidebar:**
- Admin avatar + name + role
- 3 nav buttons: Membres / Tournois / Leçons
- Active: gold dim background + gold text + gold border

### AdminMembres
- Table: Nom / Email / Ville / Niveau / ELO / Actions
- Real-time search filter
- Add form: nom, email, ville, niveau, elo, password
- Edit form: pre-filled (no email/password fields)
- Delete: `confirm()` dialog → `DELETE /api/membres/{id}` → cascades to User

### AdminTournois
- Table: Nom / Lieu / Dates / Statut / Participants / Actions
- Create/Edit form: all tournament fields
- Delete with confirmation
- **Match form** (per tournament):
  - Select white player (shows name + ELO)
  - Select black player
  - Result: 1-0 / 0-1 / ½-½
  - Round number + date
  - Submit → `POST /api/tournois/{id}/matchs` → backend auto-updates both players' ELO

### AdminLecons
- Table: Titre / Niveau / Catégorie / Date / Actions
- Create/Edit form: titre, niveau (3 options), catégorie (5 options), contenu textarea
- Delete with confirmation

---

## 15. Responsive Breakpoints

| Breakpoint | Changes |
|------------|---------|
| `< 1100px` | Reduced padding, stats grid 2 cols |
| `< 900px`  | Navbar collapses to hamburger |
| `< 768px`  | Hero single column, all grids 1 col, admin sidebar horizontal |
| `< 480px`  | Smaller font sizes, minimal padding |

---

## 16. Summary Numbers

- **9 pages** fully implemented
- **3 admin components** (Membres, Tournois, Leçons)
- **4 shared components** (Navbar, ProtectedRoute, CrystalKnight, logo)
- **1 context** (AuthContext)
- **1 service** (api.js)
- **~10 CSS files** with a unified design system
- **0 external UI libraries** — everything built from scratch
