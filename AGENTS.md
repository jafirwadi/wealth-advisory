<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Site chrome lives in `src/components/site/` and is mounted once in `src/routes/__root.tsx` (header, `<main>`, footer). Why: every route shares one layout and skip link.
- Page copy lives in `src/content/*.ts` (services, articles, case studies, FAQs, legal, images); routes only render it. Why: firm-supplied text is edited in one place. The journal is a small fixed set; move it out of code if it keeps growing.
- `src/content/guide.json` is the single source for the resources guide: the page renders it and the PDF in `public/guides/` is generated from it. Why: page and download must not drift; regenerate the PDF when the JSON changes.
- Per-route metadata goes through `pageHead()` in `src/lib/seo.ts`. Why: consistent title pattern, canonical and Open Graph tags.
- Photos render through `<Photo>` with a key from `src/content/images.ts`, using local responsive WebP files in `public/images/` with `import.meta.env.BASE_URL` paths for static hosting. Fonts use pointers in `src/assets/fonts/` via `public/fonts.css`.
- Form schemas and booking date rules live in `src/lib/forms.ts`, covered by `src/test/site-rules.test.ts`; every form confirms through `SuccessDialog`. Why: one validation and confirmation pattern.
- Firm-specific facts not yet verified are wrapped in `<Placeholder>`. Why: they are easy to find (`rg "<Placeholder"`) and replace before launch.
- Service and article detail pages are single dynamic routes (`services.$slug.tsx`, `insights.$slug.tsx`). Why: adding an entry in content creates its page.
