# Paleta de Colores Actual - KimTech (antes BR Digital)

> Documento de respaldo antes de experimentar con nuevos esquemas de color.  
> Fecha: 2025-11-15

---

## 1. Variables CSS (Definidas en `src/app/globals.css:3-22`)

| Variable | Valor Hex | Descripción / Uso Principal |
|----------|-----------|----------------------------|
| `--burgundy` | `#5C0A28` | **Color de acento principal** — Botones primarios (`.project-btn-solid`, `.top-nav-cta`), enlaces de acento, borde izquierdo hover en project rows, skill categories, availability dot, scrollbar thumb, badges de estado activo |
| `--burgundy-hi` | `#7a0f35` | **Hover del acento principal** — Hover de botones sólidos, hover nav CTA, hover project row buttons |
| `--burgundy-lo` | `#3d0619` | Variante oscura del acento (poco uso directo, disponible para gradientes/sombras) |
| `--silver` | `#A9A9A9` | **Color de texto secundario / neutro claro** — Hover de nav links, hover contact links, hover footer links, ghost button hover, project row hover texts |
| `--silver-lo` | `#6e6e6e` | **Texto muted / labels** — Section labels (`.t-section-label`), nav links default, footer links default, marquee text, form labels muted, skill row no usado directamente |
| `--ink` | `#F0EDE8` | **Texto principal / fondo de botones sólidos** — Body text, headings, botones sólidos (texto), navbar logo, contact links, project titles |
| `--paper` | `#0D0D0D` | **Fondo principal (negro casi puro)** — `html`, `body` background |
| `--chalk` | `#ffffff` | Blanco puro (poco uso directo, disponible para contrasts extremos) |
| `--ash` | `#1a1a1a` | **Fondo de tarjetas / paneles** — Skill row hover, project row hover bg, TrustSignals cards, Footer background, form inputs background |
| `--dust` | `#242424` | **Fondo de elementos elevados / image reveal** — Project image reveal background |
| `--smoke` | `var(--silver-lo)` (`#6e6e6e`) | Alias semántico para texto descriptivo muted — Bio text, descripciones, párrafos secundarios |

### Bordes y Reglas
| Variable | Valor | Uso |
|----------|-------|-----|
| `--rule` | `1px solid rgba(169, 169, 169, 0.2)` | Divisores principales: section borders, project row bottom, contact links bottom, footer top, mobile panel borders |
| `--rule-sm` | `0.5px solid rgba(169, 169, 169, 0.12)` | Divisores sutiles: skill rows, grids responsive |
| `--rule-accent` | `1px solid var(--burgundy)` | Bordes de acento (poco uso directo, disponible) |

---

## 2. Colores Hardcodeados en Componentes (No usan variables CSS)

### `src/app/servicios/ServiciosClient.tsx:72-77`
```typescript
const colorStyles: Record<string, string> = {
  burgundy: "var(--burgundy)",     // #5C0A28 - Servicio 01: Web Apps & SaaS
  coral:   "#E07A5F",              // Servicio 02: E-commerce & Marketplaces
  mint:    "#3D8B7A",              // Servicio 03: Dashboards & Paneles de Datos
  violet:  "#8B6FD9",              // Servicio 04: Mantenimiento & Evolución Continua
};
```

**Uso por servicio:**
- **Burgundy (`var(--burgundy)`)** → Icono, número, bullets deliverables, hover border/transform del card Servicio 01
- **Coral (`#E07A5F`)** → Icono, número, bullets deliverables, hover border/transform del card Servicio 02
- **Mint (`#3D8B7A`)** → Icono, número, bullets deliverables, hover border/transform del card Servicio 03
- **Violet (`#8B6FD9`)** → Icono, número, bullets deliverables, hover border/transform del card Servicio 04

### `src/components/WhatsAppFloat.tsx` (inline styles)
- Background: `#25D366` (WhatsApp green)
- Hover: `#1ebd57`
- Box-shadow: `rgba(37, 211, 102, 0.35)` / `rgba(37, 211, 102, 0.15)`

### `src/app/globals.css:544-567` (WhatsApp Float - duplicado en CSS)
Mismos valores que arriba.

---

## 3. Mapa de Uso por Componente

| Componente | Colores Usados | Notas |
|------------|----------------|-------|
| **Navbar** | `--burgundy`, `--burgundy-hi`, `--ink`, `--silver`, `--silver-lo`, `--rule`, `--ash`, `--paper` | CTA usa burgundy; links usan silver-lo/silver; scrolled usa ash background |
| **Hero (page.tsx)** | `--burgundy`, `--silver`, `--ink`, `--rule`, `--ash` | Badge disponibilidad usa burgundy; stroke text usa burgundy; botones usan burgundy/silver |
| **Marquee** | `--silver-lo`, `--burgundy` | Texto silver-lo; diamantes burgundy |
| **TrustSignals** | `--burgundy`, `--ash`, `--rule`, `--ink`, `--smoke` | Cards fondo ash; hover border burgundy; iconos emoji; proofs burgundy |
| **Sobre Mí** | `--burgundy`, `--silver-lo`, `--rule`, `--rule-sm`, `--ink`, `--smoke` | Nombre "Kim Tech" en ink; labels silver-lo; divisores rule/rule-sm |
| **Proyectos / ProjectRow** | `--burgundy`, `--burgundy-hi`, `--ash`, `--dust`, `--rule`, `--ink`, `--silver`, `--silver-lo` | Hover complejo: left bar burgundy, bg ash, texts ink/silver, botones burgundy-hi |
| **Contacto** | `--burgundy`, `--silver-lo`, `--rule`, `--ash`, `--ink`, `--smoke` | Form inputs ash; labels silver-lo; availability dot burgundy; contact links ink→silver hover; after arrow burgundy |
| **FAQSection** | `--ash`, `--rule`, `--ink`, `--smoke`, `--burgundy` | Items fondo ash; hover border burgundy; summary ink; answer smoke |
| **Servicios** | Variables CSS + **coral, mint, violet** (hardcodeados) | Cada card tiene su color acento; hover border/transform usa ese color |
| **Footer** | `--burgundy`, `--silver-lo`, `--silver`, `--rule`, `--ash`, `--ink` | Nombre KimTech en ink; links silver-lo→silver hover; payment badges silver-lo backgrounds |
| **Error / Not Found** | `--ink`, `--smoke`, `--rule`, `--burgundy` | Mínimo uso: texto principal, muted, divisores, acento en botones |
| **WhatsAppFloat** | `#25D366`, `#1ebd57` (hardcodeados) | Totalmente independiente de la paleta |

---

## 4. Jerarquía Semántica Actual

```
PRIMARIO (Acción/Brand)
├── --burgundy (#5C0A28)          → CTAs principales, acentos interactivos, brand identity
└── --burgundy-hi (#7a0f35)       → Estados hover de lo anterior

SECUNDARIO (UI/Neutro)
├── --silver (#A9A9A9)            → Hover states, texto interactivo secundario
└── --silver-lo (#6e6e6e)         → Labels, texto muted, placeholders, divisores visuales

FONDOS (Superficies)
├── --paper (#0D0D0D)             → Fondo global (base)
├── --ash (#1a1a1a)               → Tarjetas, paneles, inputs, footer
└── --dust (#242424)              → Elementos elevados (image reveal)

TÍPICO (Texto)
├── --ink (#F0EDE8)               → Texto principal, headings, botones sólidos
└── --smoke (#6e6e6e)             → Texto descriptivo, párrafos secundarios

ACENTOS POR SERVICIO (Categorización)
├── burgundy (--burgundy)         → Web Apps & SaaS
├── coral (#E07A5F)               → E-commerce & Marketplaces
├── mint (#3D8B7A)                → Dashboards & Paneles de Datos
└── violet (#8B6FD9)              → Mantenimiento & Evolución

ESPECIALES
├── #25D366 (WhatsApp)            → Float button fijo
└── --rule / --rule-sm            → Sistema de divisores coherente
```

---

## 5. Checklist para Cambio de Paleta

Al probar nuevos colores, verificar que se actualicen TODOS estos puntos:

- [ ] `:root` variables en `globals.css` (líneas 3-22)
- [ ] `--rule`, `--rule-sm`, `--rule-accent` (derivados de silver/burgundy)
- [ ] `colorStyles` en `ServiciosClient.tsx` (4 colores de servicio)
- [ ] WhatsApp Float (¿mantener verde WhatsApp o integrar a paleta?)
- [ ] Verificar contraste WCAG AA en: texto sobre paper, texto sobre ash, botones
- [ ] Probar modo oscuro/claro (actualmente solo oscuro)
- [ ] Revisar: focus states, selection, scrollbar, placeholders

---

## 6. Ideas para Nuevas Paletas (Brainstorming)

| Nombre | Primario | Secundario | Fondos | Acentos Servicios | Vibe |
|--------|----------|------------|--------|-------------------|------|
| **Actual (Burgundy Noir)** | #5C0A28 | #A9A9A9 | #0D0D0D / #1a1a1a | Burgundy/Coral/Mint/Violet | Elegante, serio, premium |
| **Midnight Tech** | #0066CC | #8AB4F8 | #0A0F1A / #131A2B | Blue/Teal/Indigo/Cyan | Corporativo, confianza, SaaS |
| **Emerald Dark** | #00A86B | #6EE7B7 | #051A0E / #0D2B1A | Green/Emerald/Teal/Lime | Crecimiento, fintech, sostenibilidad |
| **Amber Night** | #D4A800 | #F5D76E | #1A1405 / #2B200A | Amber/Orange/Yellow/Red | Energía, creativo, startup |
| **Violet Dusk** | #7C4DFF | #B39DDB | #160F2E / #231A3A | Purple/Violet/Indigo/Magenta | Innovador, IA, developer tools |
| **Monochrome Pro** | #FFFFFF | #A3A3A3 | #000000 / #171717 | Grises only + 1 accent | Minimalista, brutalista, portfolio |

> **Nota**: Mantener `--ink`, `--paper`, `--ash`, `--dust` como base neutra y solo rotar el `--burgundy` (primario) + acentos de servicio permite cambios rápidos sin tocar toda la UI.

---

*Fin del documento — Generado automáticamente para respaldo antes de experimentación*