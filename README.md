## chat-simulator

A small React demo that renders a simple chat UI for experimenting with message layout and local chat simulation logic.

Project snapshot
----------------
- Stack: React (Create React App structure)
- Entry: `src/index.js`
- Top-level app: `src/App.js`
- Main components: `src/components/ChatWindow.js`, `src/components/ChatMessage.js`
- Styles: `src/App.css`, `src/index.css`
- Test: `src/App.test.js`

What this repo contains
-----------------------
This project is a minimal client-only chat interface (no backend). It demonstrates:
- Rendering an ordered message list
- Per-message styling and alignment (sender vs receiver)
- Simple input handling to add messages

Run (development)
-----------------
From PowerShell in the project root (c:\Users\Ruben\Documents\VSCode\chat-simulator):

```powershell
npm install
npm start
```

The dev server runs on http://localhost:3000 by default and reloads on file changes.

Run tests
---------
Run the bundled test once (no watch):

```powershell
npm test -- --watchAll=false
```

Key files (purpose)
-------------------
- `package.json` — scripts and deps
- `public/index.html` — single-page shell
- `src/index.js` — React bootstrap
- `src/App.js` — app state and composition
- `src/components/ChatWindow.js` — message list, input box, local message logic
- `src/components/ChatMessage.js` — single-message rendering and props
- `src/App.css`, `src/index.css` — small styling for layout
- `src/App.test.js`, `src/setupTests.js` — test and test setup

Developer notes
---------------
- UI-only: messages live in component state. To persist, add localStorage or a backend API in `ChatWindow`.
- `ChatMessage` is the place to change message markup, add avatars, timestamps, or reactions.
- Prefer small CSS changes in `App.css` to keep the demo readable.

Suggested small improvements
--------------------------
- Persist conversation to `localStorage` so messages survive refresh.
- Add a mock bot in `ChatWindow` that replies after a short delay to demo two-way messaging.
- Add keyboard handling (Enter to send, Shift+Enter for newline).

Contact / next steps
-------------------
If you want, I can:
- add localStorage persistence (small change)
- implement a mock delayed bot reply
- add tests for message send/receive flows

README created with focused project information and PowerShell run/test commands.
