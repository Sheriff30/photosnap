# Photosnap

A photo stories site: a Frontend Mentor challenge, built full-stack. The rules in the parent folder's `CLAUDE.md` apply. This file adds what is specific to this app and wins where the two differ.

- **Design:** the Figma file in the parent's `designs/photosnap`. Never copy it into this repository. Its tokens are in `src/app-config/site.css`: `type-*` for text, which also handles Arabic, and `light-*` for the gradient
- **A new story** needs `src/lib/constants/site.ts`, its words in both `site.json` files, and three pictures in `public/stories`: 360 × 500, `-square` and `-large`
- **People:** no pictures of women on this site, by the owner's wish. The pricing page's photo was changed for it
- **The line** is joined only through `photosnap.request_invite`, which answers with a place and never says more
- **Motion:** photos `develop` and open like a shutter, words `reveal`, all through `Reveal`
- **Database:** the `photosnap` schema of the shared `portfolio` project. Migrations go through that project's own history, with names starting `photosnap_`
