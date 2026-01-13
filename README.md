<img width="1280" height="640" alt="Design OS" src="https://github.com/user-attachments/assets/a9c04258-7b9a-45b6-8475-3431cdf5dbe9" />

## The missing design process between your idea and your codebase.

[Design OS](https://buildermethods.com/design-os) is a product planning and design tool that helps you define your product vision, structure your data model, design your UI, and export production-ready components for implementation. Rather than jumping straight into code, you work through a guided process that captures what you're building and why—then hands off everything your coding agent needs to build it right.

## The Problem

AI coding tools are incredible at building fast. But the results often miss the mark. You describe what you want, the agent builds *something*, but it's not what you envisioned. The UI looks generic. Features get half-implemented. You spend as much time fixing and redirecting as you would have spent building.

**The core issue:** we're asking coding agents to figure out what to build *and* build it simultaneously. Design decisions get made on the fly, buried in code, impossible to adjust without starting over. There's no spec. No shared understanding. No source of truth for what "done" looks like.

## The Design OS Process

Design OS powers a guided design and architecture process. You + AI, working together through structured steps. Each step is a conversation where the AI asks questions, you provide direction, and together you shape a product that matches your vision.

### 1. Product Overview (`/product-vision`)
Define your product's core description, the problems it solves, and key features.
**Output:** `product/product-overview.md`

### 2. Product Roadmap (`/product-roadmap`)
Break your product into 3-5 development sections. Each section represents a self-contained area that can be designed and built independently.
**Output:** `product/product-roadmap.md`

### 3. Data Model (`/data-model`)
Define the core entities and relationships in your product. This establishes the "nouns" of your system and ensures consistency across sections.
**Output:** `product/data-model/data-model.md`

### 4. Design System (`/design-tokens`)
Choose your color palette (from Tailwind) and typography (from Google Fonts). These tokens are applied to all screen designs.
**Output:** `product/design-system/colors.json`, `product/design-system/typography.json`

### 5. Application Shell (`/design-shell`)
Design the persistent navigation and layout that wraps all sections.
**Output:** `product/shell/spec.md`, `src/shell/components/`

### 6. Section Design
For each section in your roadmap, you will run through these steps:
- **Shape Section** (`/shape-section`): Define the specification
- **Sample Data** (`/sample-data`): Create sample data and types
- **Design Screen** (`/design-screen`): Create screen designs
- **Screenshot** (`/screenshot-design`): Capture screenshots

### 7. Export (`/export-product`)
Generate the complete export package with all components, types, and handoff documentation.
**Output:** `product-plan/`

---

## Core Concepts

### The Four Pillars
Design OS is organized around four main areas:
1. **Product Overview**: The "what" and "why"
2. **Data Model**: The "nouns" of the system
3. **Design System**: The "look and feel"
4. **Application Shell**: The persistent chrome

### Contexts
When working in Design OS, be aware of two distinct contexts:
- **Design OS Application**: The tool itself, living in `src/`. Uses a specific "Refined Utility" aesthetic (Stone/Lime colors, DM Sans).
- **Product Design**: The product you are building. Its files live in `product/` and `src/sections/`, using your chosen design tokens.

---

## File Structure

```
product/                           # Product definition (portable)
├── product-overview.md            # Product description, problems/solutions, features
├── product-roadmap.md             # List of sections with titles and descriptions
│
├── data-model/                    # Global data model
│   └── data-model.md              # Entity descriptions and relationships
│
├── design-system/                 # Design tokens
│   ├── colors.json                # { primary, secondary, neutral }
│   └── typography.json            # { heading, body, mono }
│
├── shell/                         # Application shell
│   └── spec.md                    # Shell specification
│
└── sections/
    └── [section-name]/
        ├── spec.md                # Section specification
        ├── data.json              # Sample data for screen designs
        ├── types.ts               # TypeScript interfaces
        └── *.png                  # Screenshots

src/
├── shell/                         # Shell design components
│   ├── components/
│   │   ├── AppShell.tsx
│   │   ├── MainNav.tsx
│   │   ├── UserMenu.tsx
│   │   └── index.ts
│   └── ShellPreview.tsx
│
└── sections/
    └── [section-name]/
        ├── components/            # Exportable components
        │   ├── [Component].tsx
        │   └── index.ts
        └── [ViewName].tsx         # Preview wrapper

product-plan/                      # Export package (generated)
├── README.md                      # Quick start guide
├── product-overview.md            # Product summary
├── prompts/                       # Ready-to-use prompts for coding agents
├── instructions/                  # Implementation instructions
├── design-system/                 # Tokens, colors, fonts
├── data-model/                    # Types and sample data
├── shell/                         # Shell components
└── sections/                      # Section components (with tests.md each)
```

---

## Development Guidelines

These rules apply when extending Design OS or modifying generated components.

### Design Requirements
- **Mobile Responsive**: Use Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`).
- **Light & Dark Mode**: Use `dark:` variants for all colors.
- **Use Design Tokens**: Apply the product's color palette and typography. Fall back to `stone`/`lime` only if undefined.
- **Props-Based Components**: All exportable components must accept data via props. No direct data imports.
- **No Navigation in Screens**: Section screens should not include navigation chrome.

### Tailwind CSS Directives
- **Tailwind CSS v4**: This project uses Tailwind v4 exclusively.
- **No tailwind.config.js**: v4 does not use this configuration file.
- **Utility First**: Avoid custom CSS. Use built-in utility classes.
- **Standard Colors**: Use Tailwind's built-in colors (e.g., `stone-500`, `lime-400`).

---

## Documentation & Installation

Docs, installation, usage, & best practices 👉 [It's all here](https://buildermethods.com/design-os)

---

## Support, Training & Community

For official support, training, and community as you use Design OS—for yourself or with your team, consider joining _Builder Methods Pro_. You'll get access to Brian Casel (the creator) for questions, a community of builders using Design OS, plus all Builder Methods workshops and training on AI-first development.

👉 [Join Builder Methods Pro](https://buildermethods.com/pro)

---

## Follow updates & releases

Read the [changelog](CHANGELOG.md)

[Subscribe to be notified of major new releases of Design OS](https://buildermethods.com/design-os)

---

## Created by Brian Casel @ Builder Methods

Created by Brian Casel, the creator of [Builder Methods](https://buildermethods.com), where Brian helps professional software developers and teams build with AI.

Get Brian's free resources on building with AI:
- [Builder Briefing newsletter](https://buildermethods.com)
- [YouTube](https://youtube.com/@briancasel)
