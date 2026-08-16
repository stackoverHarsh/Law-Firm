# Product Requirements Document (PRD): Enterprise Business Law Firm Website

## Tech Stack
*   **Framework:** Next.js (App Router)
*   **Library:** React
*   **Styling:** Tailwind CSS
*   **Language:** TypeScript

## Optimization Focus
*   Traditional SEO
*   Generative Engine Optimization (GEO)
*   Answer Engine Optimization (AEO)
*   High-Performance Minimalist UI

---

## 1. Project Overview & Objectives
To design, build, and deploy a state-of-the-art web application for a premier business law firm. The platform must blend an ultra-clean, minimalist design aesthetic with rigorous enterprise-grade performance, dynamic search engine optimization, and advanced AI-answer engine visibility (GEO/AEO).

### Core Goals:
*   **Brand Authority:** Establish institutional trust through precise typography, whitespace, and credential structuring.
*   **Client Conversion:** Streamline the transition from anonymous visitor to booked consultation.
*   **AI & Search Dominance:** Maximize discoverability across traditional search engines (Google SERPs) and generative AI answer platforms (ChatGPT, Perplexity, Google AI Overviews, Claude).

## 2. Technical Architecture & Stack (Next.js)
*   **Framework:** Next.js (App Router, utilizing Server Components by default for optimal performance and SEO).
*   **Styling:** Tailwind CSS (enforcing strict structural grids and minimalist tokens).
*   **Language:** TypeScript for type safety across API routes, dynamic metadata, and components.
*   **Rendering Strategy:** 
    *   **Static Generation (SSG / ISR):** For evergreen pages (Homepage, Practice Areas, Attorney Bios) using Incremental Static Regeneration to maintain lightning-fast response times.
    *   **Server-Side Rendering (SSR):** For dynamic insights/blog listings and targeted intake forms.

## 3. SEO, GEO, and AEO Specifications
To ensure maximum visibility in modern AI-driven discovery ecosystems, the architecture must support the following technical and structural requirements:

### A. Dynamic SEO & Metadata Pipeline
*   **Dynamic OpenGraph & Meta Tags:** Implement Next.js generateMetadata API dynamically pulling titles, descriptions, canonical URLs, and structured social share cards for every practice area and insight post.
*   **XML Sitemap & Robots.txt:** Fully automated sitemap generation including blog articles, attorney profiles, and practice hubs, paired with clean crawler management.

### B. Generative Engine Optimization (GEO) & Answer Engine Optimization (AEO)
*   **Answer-First Content Layouts:** Structure editorial and practice-area content blocks with a direct, definitive 2–3 sentence summary capsule in the top 30% of the page to maximize citation rates by LLMs.
*   **Question-Based Headings (H2/H3):** Format section headings as natural language questions that target high-intent user prompts (e.g., "How do we structure cross-border M&A transactions?").
*   **Structured Data & Schema Markup (JSON-LD):** Implement robust, valid schema markup across all templates:
    *   `Organization` & `WebSite` sitewide.
    *   `LegalService` schema specifying practice locations, service offerings, and contact details.
    *   `Attorney` schema embedded within individual lawyer profiles.
    *   `FAQPage` schema on all service and resource pages to capture AI snippet real estate.
*   **Data-Backed Authority Signals:** Enforce content guidelines that incorporate explicit legal statistics, regulatory dates, and professional citations to elevate AI trust scores.

## 4. Feature Matrix & Page Specifications

| Page / Component | Core Features & Content Elements | Technical & Optimization Requirements |
| :--- | :--- | :--- |
| **Global Layout** | Minimalist navigation, responsive mobile drawer, footer with mandatory privacy policy, terms, and attorney advertising disclaimers. | Server-side rendered navigation, automated asset optimization, high-contrast accessible color tokens (#FCFCFC background, #111111 slate text). |
| **Homepage** | • Outcome-driven Hero Statement ("Strategic Legal Counsel for Enterprises")<br>• Core Practice Area Grid (1px minimalist borders)<br>• Trust Signals & grayscale institutional badges<br>• Direct CTA ("Schedule a Consultation"). | SSG with ISR (revalidate every 3600s), fully optimized semantic H1/H2 hierarchy, Organization & LegalService schema. |
| **Practice Areas** | • Deep-dive business service breakdown (Corporate Formation, M&A, IP, Litigation)<br>• Clear scenario-based utility explanations. | FAQPage schema integrated per service; optimized for conversational query strings to target AI Overviews. |
| **Attorney Bios** | • High-resolution monochrome/clean portraits<br>• "How I Help" summary, bar admissions, education, and notable cross-border/transaction highlights. | Individual Person / Attorney structured schema linked to the primary law firm entity. |
| **Insights / Blog** | • Regulatory updates & downloadable frameworks (e.g., Startup Legal Checklist)<br>• Answer-capsule architecture for articles. | Dynamic route generation (`/insights/[slug]`), Article schema, automated RSS feed generation. |
| **Contact / Intake** | • Clean form with border-bottom input fields<br>• Expected response time indicator ("Within 2 business hours")<br>• Secure submission pipeline. | Secure POST handling via Next.js Route Handlers, CSRF protection, SSL-encrypted payload transit. |

## 5. Non-Functional Requirements
*   **Performance:** Core Web Vitals targets: LCP < 2.0s, FID/INP < 100ms, CLS < 0.1. Zero layout shifting caused by late-loading font tokens or heavy media.
*   **Accessibility (a11y):** Full WCAG 2.1 AA compliance across all components, ensuring readable contrast ratios between text and background layers.
*   **Security:** Strict header policies (HSTS, CSP, X-Frame-Options) and secure handling of confidential client inquiry inputs.
