# Paylenz Architecture

## Application Structure

```text
app/
  layout.tsx       Shared document layout and metadata
  page.tsx         Public landing page
  login/page.tsx   Login experience
  signup/page.tsx  Account creation experience
  dashboard/page.tsx
                   Dashboard route

components/
  BrandLogo.tsx    Reusable Z slash brand mark
  SimplePaylenzDashboard.tsx
                   Active responsive dashboard implementation

public/            Static assets
```

## Function Reference

### `BrandLogo`

- Location: `components/BrandLogo.tsx`
- Purpose: Renders the Paylenz Z slash logo and wordmark.
- Customization: Accepts mark, wordmark, and slash Tailwind style overrides.

### `SimplePaylenzDashboard`

- Location: `components/SimplePaylenzDashboard.tsx`
- Purpose: Renders the active financial dashboard and manages client interactions.
- State:
  - `active`: Selected dashboard section
  - `period`: Active reporting period
  - `mobileNav`: Mobile sidebar visibility
  - `uploadOpen`: Statement upload modal visibility
  - `selectedFile`: Statement chosen by the user
  - `uploading`: Upload processing state
  - `uploaded`: Successful upload state

### `processFile`

- Purpose: Simulates statement processing and completes the upload state.
- Behavior: Requires a selected file, enters a loading state, and displays success after processing.

### `closeUpload`

- Purpose: Resets all upload state and closes the statement modal.

### `selectSection`

- Purpose: Updates the active dashboard section and closes mobile navigation.

### `HomePage`

- Location: `app/page.tsx`
- Purpose: Public marketing and onboarding landing page.

### `LoginPage`

- Location: `app/login/page.tsx`
- Purpose: Renders login UI and routes successful submissions to `/dashboard`.

### `SignupPage`

- Location: `app/signup/page.tsx`
- Purpose: Renders account registration UI and routes successful submissions to `/dashboard`.

### `DashboardRoute`

- Location: `app/dashboard/page.tsx`
- Purpose: Route boundary that renders `SimplePaylenzDashboard`.

### `RootLayout`

- Location: `app/layout.tsx`
- Purpose: Provides global styles, metadata, and the shared HTML/document structure.

## Dashboard Sections

- **Overview:** Balance, cash flow, transactions, and category spending.
- **Transactions:** Recent transaction list.
- **Accounts:** Connected account summary cards.
- **Insights:** Simple financial recommendations.

## Naming and Maintenance Guidelines

- Route components live in `app/<route>/page.tsx`.
- Shared reusable UI belongs in `components/`.
- Function names should describe behavior: `processFile`, `closeUpload`, `selectSection`.
- JSDoc comments should explain purpose and behavior, not restate TypeScript types.
- Client-only state and event handlers belong in client components.
- Styling uses Tailwind utility classes with shared Paylenz brand colors.
