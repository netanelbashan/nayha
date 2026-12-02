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

- Keep courtyard and pool presentation in a dedicated browser-safe component; mount inline videos only after a click, preserve fixed media dimensions, and pause the other outdoor video when playback starts to avoid competing audio and unnecessary downloads.
- Use the shared Radix dialog for accommodation galleries and mobile navigation so keyboard focus, Escape dismissal, and scroll locking stay consistent.
- Share viewport reveal behavior through the browser-safe ScrollReveal component, respecting reduced-motion preferences to keep section transitions consistent.
- Build contact inquiry WhatsApp links with the browser-safe inquiry helper; hand off to WhatsApp for user-confirmed sending rather than claiming automatic delivery.
