# Shahryar Pirooz — Personal Website & Blog

My personal website and developer blog, built to showcase my projects, share technical knowledge, and document my thoughts and experiences in software development.

**Live Website:** [shahryar-pirooz.github.io](https://shahryar-pirooz.github.io)  
**Repository:** [Shahryar-Pirooz.github.io](https://github.com/Shahryar-Pirooz/Shahryar-pirooz.github.io)

## Overview

This project serves as my personal space on the web, combining a developer portfolio with a technical blog.

The website is designed to present my work, share articles about software engineering and web development, and provide a way to get in touch.

## Features

- **Personal Portfolio:** A dedicated space to introduce myself and showcase selected projects.
- **Technical Blog:** Publish articles, tutorials, and thoughts about software development and programming.
- **Article Search:** Search through published blog posts.
- **Pagination:** Navigate blog posts with paginated results.
- **Content Management:** Structured Markdown-based content powered by Nuxt Content.
- **Responsive UI:** Modern interface built with Nuxt UI and Tailwind CSS.
- **Animations:** Motion effects with support for respecting user motion preferences.
- **SEO:** Search engine optimization powered by Nuxt SEO.

## Tech Stack

| Technology | Purpose |
|---|---|
| [Nuxt 4](https://nuxt.com/) | Application framework |
| [Vue 3](https://vuejs.org/) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Nuxt UI](https://ui.nuxt.com/) | UI components |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling |
| [Nuxt Content](https://content.nuxt.com/) | Content management |
| [Nuxt Image](https://image.nuxt.com/) | Image optimization |
| [Motion for Vue](https://motion.dev/) | Animations |
| [Nuxt SEO](https://nuxtseo.com/) | SEO management |
| [ESLint](https://eslint.org/) | Code quality |

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended)
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Shahryar-Pirooz/Shahryar-pirooz.github.io.git

cd Shahryar-pirooz.github.io
```

Install dependencies:

```bash
bun install
```

### Development

Start the development server:

```bash
bun run dev
```

The application will be available at:

```text
http://localhost:3000
```

### Production Build

Build the application:

```bash
bun run build
```

Preview the production build locally:

```bash
bun run preview
```

### Static Generation

Generate a static version of the website:

```bash
bun run generate
```

The generated output is available in the `.output/public` directory.

## Project Structure

```text
.
├── app/
│   ├── assets/          # Global styles and assets
│   ├── components/      # Reusable Vue components
│   ├── composables/     # Reusable application logic
│   ├── layouts/         # Application layouts
│   ├── pages/           # Application routes
│   └── app.vue          # Application entry point
│
├── public/              # Static assets
├── .github/
│   └── workflows/       # GitHub Actions workflows
│
├── content.config.ts    # Content collection configuration
├── nuxt.config.ts       # Nuxt configuration
├── package.json         # Dependencies and scripts
└── tsconfig.json        # TypeScript configuration
```

## Blog Content

The blog uses [Nuxt Content](https://content.nuxt.com/) to manage articles.

Articles are written in Markdown and organized through a dedicated content collection.

Each article supports the following metadata:

| Field | Description |
|---|---|
| `date` | Publication date |
| `updatedAt` | Last update date (optional) |
| `author` | Article author |
| `cover` | Cover image (optional) |
| `tags` | Article tags |

Example frontmatter:

```yaml
---
title: "Understanding Modern Web Development"
description: "An introduction to modern web development practices."
date: 2026-12-06
author: "Ess"
tags:
  - Web Development
  - JavaScript
  - Software Engineering
---
```

## Scripts

| Command | Description |
|---|---|
| `bun run dev` | Start the development server |
| `bun run build` | Build for production |
| `bun run generate` | Generate a static website |
| `bun run preview` | Preview the production build |
| `bun install` | Install dependencies |

## License

This project is a personal website. Unless otherwise specified, its source code and content are not intended to grant permission for redistribution or commercial reuse.
