# Hero links (LinkedIn, GitHub, Contact)

The links at the bottom of the hero use the "dissolve" effect:

1. Each word is erased letter by letter, with a blinking neon `_`.
2. Its neon icon appears in the same place.
3. After a few seconds the word is typed back, then erased again. This repeats.
4. The links go one after the other, never all at once.
5. Hover (or Tab focus) on a link shows its word.

Visitors who turned on "reduce motion" see the neon icons only, with no movement.

Code: `apps/web/src/sections/Hero/HeroSocials.tsx`
Styles: `.hero_socials` and `.hero_social*` in `apps/web/src/sections/Hero/_hero.scss`

## Add another link

Add one line to the `ITEMS` list in `HeroSocials.tsx`. It appears on the same row as the others,
takes its turn after the last one, and gets the same effect.

```tsx
import { Instagram } from 'lucide-react' // or your own <svg>, like LinkedInIcon

const ITEMS: Item[] = [
  { label: 'LinkedIn', href: PROFILE.linkedinUrl, icon: <LinkedInIcon />, external: true },
  { label: 'GitHub', href: PROFILE.githubUrl, icon: <GitHubIcon />, external: true },
  { label: 'Contact', href: '#contact', icon: <Mail size={20} aria-hidden="true" /> },
  // new link:
  { label: 'Instagram', href: 'https://instagram.com/…', icon: <Instagram size={20} aria-hidden="true" />, external: true },
]
```

- `label`: the word that is erased. Screen readers read it as the link name.
- `href`: where the link goes. `#contact` jumps to a section of the page.
- `icon`: 20 px, with `aria-hidden="true"`. It takes the neon colour by itself.
  Use `fill="currentColor"` (brand logos) or `stroke="currentColor"` (line icons) in a custom `<svg>`.
  lucide-react has no brand logos: copy the logo path from simpleicons.org.
- `external: true`: opens in a new tab. Leave it out for links inside the site.

The row never wraps (`flex-wrap: nowrap`), and the gap shrinks on small screens.
Four links fit on a phone. With five or more, check the phone view; use shorter words if needed.

## Change the timing

At the top of `HeroSocials.tsx`, in milliseconds:

| Constant       | Default | What it does                                     |
| -------------- | ------- | ------------------------------------------------ |
| `START_MS`     | 2000    | First erase, after the hero entrance animation   |
| `STAGGER_MS`   | 450     | Gap between one link and the next                |
| `CHAR_MS`      | 55      | One letter erased or typed                       |
| `ICON_HOLD_MS` | 6000    | How long the icons stay before the words return  |
| `WORD_HOLD_MS` | 1200    | How long a word stays before it is erased again  |

The longest word sets the cycle length for every link, so the order stays the same over time.
