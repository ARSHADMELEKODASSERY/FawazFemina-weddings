<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- All invitation copy, dates, contacts and feature toggles live in src/config/wedding.ts; components read from it — keeps the invite editable in one place.
- RSVPs go to the public.rsvps table with insert-only anon access — guests submit without accounts, nobody can read responses from the browser.
- Use a full-width invitation shell with bounded reading sections and breakpoint grids; fixed overlays align to the shell or viewport so phone and desktop layouts stay consistent.
