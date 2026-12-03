# App images

## `public/imgs/screens/` (phone frame)

Raw app screens from `new-ss-raw/`, shown inside the CSS phone frame
(`src/components/phone-frame`). The phone's status bar (rows 0–100) and the
Android navigation bar (rows 2276+) are cropped off, then resized to 600×1209 webp.

| File | Used in |
|------|---------|
| `transactions.webp` | Hero |
| `share.webp` | Features: invite your people |
| `activity.webp` | Features: see who changed what |
| `workspaces.webp` | Features: personal and business apart |
| `budget.webp` | Features: budgets |
| `insights.webp` | Features: insights |
| `history.webp` | Download CTA banner |

To add one, from the project root:

    node -e 'require("sharp")("new-ss-raw/NAME.png").extract({left:0,top:100,width:1080,height:2176}).resize(600).webp({quality:82}).toFile("public/imgs/screens/NAME.webp")'

## `public/imgs/screenshots/` (store screenshots)

Play Store screenshots from `new-ss/` with their own headline and background,
resized to 720×1280 webp. Used in the "See Zherani in action" carousel:
`balances`, `account-history`, `search`, `recurring`.

    node -e 'require("sharp")("new-ss/N-NAME.webp").resize(720,1280).webp({quality:82}).toFile("public/imgs/screenshots/NAME.webp")'

`public/imgs/og-image.jpg` (link preview image) comes from `new-ss/0-feature-graphic.webp`.
