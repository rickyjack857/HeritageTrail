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

## Uploaded lab integration
- Adapt uploaded DOM scripts into browser-safe pure billing and session-only demo-auth modules; React owns rendering and TanStack owns navigation to prevent stale listeners and HTML-path redirects.
- Keep demo account profiles and salted PBKDF2 verifiers in sessionStorage, never plaintext passwords or credential data in localStorage; this preserves reloadable lab demos without pretending to provide real authentication.

## Destination discovery
- Keep the India-wide six-destination region catalog separate from detailed photographic records, merging by destination name and state so every discovery, map, and planning selector uses the same collection.
- Render destination photographs only when available for that actual place, otherwise use a location visual; the gallery contains only photographic records to prevent unrelated or broken images.
- Compute visit readiness from saved destinations and visit plans, not session access, so new visitors have no artificial progress.
