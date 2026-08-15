# Sujan — Portfolio with a Harmless Prank

A small, responsive portfolio site for **Sujan** (Developer • Creator •
Student), built with plain HTML, CSS, and vanilla JavaScript — no
frameworks, no build step, no external services.

Hidden inside it is a fake "security scan" Easter egg: a full-screen
terminal-style overlay that fakes a dramatic, red-alert "breach"
sequence — complete with a fictional "compromised profile" card and a
"Show Password" reveal button — before ending with a clear
"GOTCHA — this was fake" screen.

**Everything shown during the fake breach (name, IP address, social
handles, password) is made-up placeholder text written for the joke.
None of it refers to, or was generated from, any real person's actual
information.** If you plan to point this at a specific friend, swap
the placeholder values in `script.js`'s `FAKE_PROFILE` object for
other clearly fictional ones — avoid using anyone's real name, photo,
or real account handles, even lightly disguised, since the "leaked
password" framing can read as genuinely alarming or embarrassing if
it's ever mistaken for real.

## Privacy Notice

**This project contains a visual prank only. It does not collect,
store, or transmit visitor information.**

The "Secret Feature" scan is a scripted text-and-progress-bar
animation. It never reads your IP address, location, device details,
cookies, local storage, or any form/browser data, and it never makes
a network request of any kind. Every "status" line it prints
(`Analyzing browser...`, `Checking network...`, etc.) is a static
string — none of it corresponds to a real check.

## Project Structure

```text
portfolio-prank/
├── index.html   Page structure (hero, about, skills, projects, contact, scan overlay)
├── style.css    All styling, including the dark theme and terminal look
├── script.js    Scan animation logic and Easter-egg triggers
└── README.md    This file
```

## Running It

No build tools or servers required. Just open `index.html` in any
modern browser (Chrome, Edge, Firefox, or Safari).

## Triggering the Fake Scan

There are three ways to start it:

1. Click the **"View Secret Feature"** button under the hero section.
2. Open the page with `?scan=1` in the URL, e.g.
   `index.html?scan=1` — the scan starts automatically.
3. Press **Ctrl + Shift + S** anywhere on the page.

In every case, the same purely visual animation runs: a longer
sequence of fake status messages with a progress bar moving from 0%
to 100%, a red-alert "target profile located" card with a fictional
name/IP/social handles and a **"Show Password"** toggle, and finally
the "GOTCHA" reveal with a **"Back to Portfolio"** button to close it.

## Accessibility Notes

- All interactive controls are real `<button>` elements, reachable
  and operable by keyboard.
- The scan overlay is a `role="dialog"` with a simple focus trap and
  closes on `Escape` or the "Back to Portfolio" button.
- The progress indicator uses a native `<progress>` element.
- Visitors with `prefers-reduced-motion` enabled get a shorter,
  calmer version of the animation (no scan-line sweep, no fade-ins).

## What This Project Deliberately Avoids

To keep the prank harmless, the scan code never uses:

- `fetch()`, `XMLHttpRequest`, or `WebSocket`
- `navigator.geolocation`
- `document.cookie`
- `localStorage` or `sessionStorage`
- Any external tracking, analytics, or third-party scripts

If you inspect `script.js`, every step of the "scan" is just a
`setTimeout`/`setInterval` call that updates text content, CSS
classes, and the `<progress>` value already sitting in the page.
