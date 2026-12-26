# T-001 Move the styles to Tailwind

The standard (`gwi/user-interface-design.md` in `sop:standards`) uses Tailwind
wherever the platform allows it. This app styles every component with a CSS
Module next to it (`src/**/*.module.css`), the print layout included.

Size: every component's styles are rewritten, and the printed calendar has to
come out pixel for pixel the same (`mise run test:smoke`), or the reference PDF
is replaced on purpose. Left out of the set-up because it changes the app.
