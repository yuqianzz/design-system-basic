# Basic Design System

Basic Design System is a foundational design system providing the core components, design tokens, typography, colours, and layout guidance teams need to start building consistent digital products.

[Explore the live design system on GitHub Pages](https://yuqianzz.github.io/design-system-basic/). GitHub Actions builds and publishes the site on every push to `main`.

## What's Included

- **Typography** - typeface guidance, text styles, and practical pairing examples.
- **Colours** - semantic tokens and colour themes for consistent product UI.
- **Components** - reusable buttons, tags, navigation, and other interface patterns.
- **Layouts** - responsive arrangements for dashboards, cards, and content-heavy screens.
- **Tables** - examples for presenting structured information clearly and consistently.

## Design System Preview

The design system includes guidance and examples for core interface foundations, reusable components, page layouts, and data-heavy product screens.

| Typography                                                                                                | Components                                                                                               |
| --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| <img src="./docs/screenshots/typography.png" alt="Design System Basic typography examples" width="420"> | <img src="./docs/screenshots/components.png" alt="Design System Basic component examples" width="420"> |

| Colours                                                                                                  | Layout                                                                                            |
| -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| <img src="./docs/screenshots/colours.png" alt="Design System Basic colour token examples" width="420"> | <img src="./docs/screenshots/layout.png" alt="Design System Basic layout examples" width="420"> |

## Frontend

The working frontend app and design system source live in [`frontend`](./frontend).

### Run Locally

```bash
cd frontend
npm install
npm run dev
```

For development commands, quality checks, and project structure, see [`frontend/README.md`](./frontend/README.md).

For practical guidance on using tokens, typography, and components in product code, see the [`Design System Guide`](./frontend/DESIGN_SYSTEM_GUIDE.md).
