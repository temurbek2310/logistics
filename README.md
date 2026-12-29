<div align="center">

<img src="docs/images/preview.webp" width="100%" alt="Scrolling through the KV page: a reach stacker loads a container onto a truck, then the freight services slide past">

<br><br>

# KV Freight Services

**Everything your freight needs. Under one group.**

A scroll-driven landing page for a freight group.<br>
Scroll, and a crane loads a container, the truck pulls away and the services roll past.

<br>

### [▶&nbsp; View the live site](https://temurbek2310.github.io/logistics/)

![HTML5](https://img.shields.io/badge/HTML5-111111?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-111111?style=flat-square&logo=css&logoColor=white)
![Vanilla JavaScript](https://img.shields.io/badge/JavaScript-vanilla-2f63ff?style=flat-square&logo=javascript&logoColor=white&labelColor=111111)
![Dependencies: 0](https://img.shields.io/badge/dependencies-0-2f63ff?style=flat-square&labelColor=111111)
![Build step: none](https://img.shields.io/badge/build_step-none-2f63ff?style=flat-square&labelColor=111111)

[About](#about) · [The film](#the-film) · [Services](#services) · [Features](#features) · [Quick start](#quick-start) · [How it works](#how-it-works) · [Customise](#customise) · [Deploy](#deploy)

</div>

---

## About

Most logistics sites open with a stock photo and a list. This one tells the story of a shipment instead: the visitor's scroll wheel is the engine.

The whole page is **a single `index.html` file** with its styles, script and fonts built in. There is no framework, no package to install and nothing to compile.

| 1. Load | 2. Introduce | 3. Explore |
|:---:|:---:|:---:|
| <img src="docs/images/desktop-load.webp" alt="A reach stacker lowers a blue container onto a truck"> | <img src="docs/images/desktop-head.webp" alt="The truck in front of giant lettering, with the headline below"> | <img src="docs/images/desktop-cards.webp" alt="Service cards for air, ocean, customs, warehousing and project cargo"> |
| Scrolling moves the film frame by frame | The truck drives past the giant title | Five services slide in and light up |

## The film

A 4-second, 1080p clip drives the first half of the page. The visitor's scrolling moves it forwards and backwards, frame by frame.

<div align="center">
<img src="docs/images/film.webp" width="860" alt="The film: a reach stacker lifts a container and sets it on a truck, which is left ready to go">
<br>
<sub><a href="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/409763c0-95f4-49d3-a601-dc564d55072b.mp4">Watch the full-resolution video (MP4)</a></sub>
</div>

### Storyboard

<img src="docs/images/film-storyboard.webp" width="100%" alt="Six frames from the film, in order from left to right and top to bottom">

## Services

What the page presents:

| | Service | Summary |
|:---:|---|---|
| <img src="docs/icons/air.svg" width="34" alt=""> | **Air freight** | Express, priority and deferred options across global lanes, booked and tracked end to end |
| <img src="docs/icons/ocean.svg" width="34" alt=""> | **Ocean freight** | FCL and LCL sailings on every major trade lane, chosen on cost and transit time |
| <img src="docs/icons/customs.svg" width="34" alt=""> | **Customs brokerage** | Licensed in-house brokers for classification, duties and inspections |
| <img src="docs/icons/warehousing.svg" width="34" alt=""> | **Warehousing and 3PL** | Bonded and general storage, pick and pack, and distribution |
| <img src="docs/icons/project.svg" width="34" alt=""> | **Project cargo** | Oversized and heavy-lift moves, engineered, permitted and escorted |

## Features

- **Film controlled by scrolling.** The video never plays by itself. Scroll down and the crane works; scroll up and it runs backwards.
- **Real depth.** The giant "Our services" lettering passes *behind* the truck, using a CSS blend mode rather than a cut-out.
- **Live speedometer.** The KM/H readout follows how fast the visitor scrolls.
- **Text that lights up.** Each card fades from cobalt to white as it enters the screen.
- **Made for phones too.** Portrait screens get their own layout, and small screens load a lighter 720p film.
- **Considerate.** Honours the visitor's reduced-motion setting, shows keyboard focus and hides decoration from screen readers.
- **Built-in recorder mode.** Add `?rec=1` for a hands-free 11-second run, ready for screen capture.

<div align="center">
<br>
<img src="docs/images/mobile.webp" width="860" alt="Four phone views, from the crane to the service cards">
<br>
<sub>The same journey on a phone</sub>
</div>

## Quick start

```bash
git clone https://github.com/temurbek2310/logistics.git
cd logistics
```

Open `index.html` in a browser, or run a small local server:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>, or <http://localhost:8000/?rec=1> for recorder mode.

> [!NOTE]
> The film and its poster image load from a CDN, so you need an internet connection to see them.

## How it works

One tall page holds one pinned scene. The scroll position alone decides what the visitor sees.

```mermaid
flowchart LR
    S([Scroll position]) --> A[Act 1<br>Film]
    S --> B[Act 2<br>Services]
    S --> K[Scroll speed]
    A --> A1[Seek the video<br>to the matching frame]
    B --> B1[Slide the title<br>and service cards]
    B --> B2[Light up each card<br>as it enters]
    K --> K1[KM/H readout]
```

1. **Layout** measures the screen and content, then sets the page height so both acts get the right amount of scroll.
2. **Act 1** lasts 2.4 screens of scrolling and maps them onto the film.
3. **Act 2** starts when the truck is in place and moves the services from right to left.
4. **One animation loop** draws everything and eases the film towards its target, so it stays smooth.

### Project structure

```text
logistics/
├── index.html        the complete site: markup, styles, script and fonts
├── og-image.jpg     preview shown when the link is shared (1200 × 630)
├── README.md
└── docs/
    ├── icons/        service icons used in this README
    └── images/       screenshots and the animated preview
```

## Customise

Everything lives in `index.html`.

| To change | Edit |
|---|---|
| Brand colours | `--ink`, `--cobalt` and `--giant` in `:root` |
| Headline and services | The `.lead` block and the `.card` articles |
| Film | `MEDIA`, `SRC_1080` and `SRC_720` in the script, and the video's `poster` |
| Link preview | The `og:` and `twitter:` tags in `<head>`, and `og-image.jpg`. If the site moves, update their absolute URLs and the canonical link |
| Length of the film act | `A`, in screens of scrolling |
| Fit for a new film | `EDGE`, `LINE` and `SETTLED`, which align the page with the footage |

### Design tokens

| Token | Value | Used for |
|---|---|---|
| Ink | `#111111` | Text and the road |
| Cobalt | `#2F63FF` | Accent |
| Giant | `#E9E9E9` | Background lettering |
| Anton | Display | Headlines |
| Archivo | Text | Copy and navigation |
| JetBrains Mono | Mono | Speedometer |

## Deploy

**Live now:** <https://temurbek2310.github.io/logistics/>

The site is hosted on GitHub Pages from the `main` branch, so every change merged into `main` is published automatically, usually within a few minutes.

It is a static page, so any other host works too. On **Vercel**, import the repository, set **Framework Preset** to **Other** and leave the build command empty.

## Before launch

- [ ] Point **Work with us** and **Follow** to real pages; both are placeholders today
- [ ] Add contact details
- [ ] Host the film alongside the site, or on a CDN you control
- [ ] Add a licence

## Credits

Fonts: [Anton](https://fonts.google.com/specimen/Anton), [Archivo](https://fonts.google.com/specimen/Archivo) and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono), all under the SIL Open Font License 1.1.

<div align="center">
<br>
<sub><b>KV</b> · From origin to destination</sub>
</div>
