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

- Keep courtyard and pool presentation in a dedicated browser-safe component; use fixed matching 9:16 frames with uncropped media and contained controls, mount inline videos only after a click, pause the other video on playback, and fade back to the preview and reset after ending to prevent layout shifts and competing audio.
- Use the shared Radix dialog for accommodation galleries and mobile navigation so keyboard focus, Escape dismissal, and scroll locking stay consistent.
- Share viewport reveal behavior through the browser-safe ScrollReveal component, respecting reduced-motion preferences to keep section transitions consistent.
- Build contact inquiry WhatsApp links with the browser-safe inquiry helper; hand off to WhatsApp for user-confirmed sending rather than claiming automatic delivery.

- Express the hospitality palette through shared semantic CSS tokens and apply heading fonts by content language; this keeps all sections and controls visually consistent.
- Render brand images visibly in the initial HTML and preload the shared logo in the root head; logo visibility must not wait for hydration or a load-event fade.
- Keep the header logo absolutely centered over a three-column header grid (end cell pinned to col 3) and shrink it on scroll via the header's data-scrolled state; the logo leaves grid flow, so columns must not depend on it.
