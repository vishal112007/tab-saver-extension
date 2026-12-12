# Tab Saver

![Manifest V3](https://img.shields.io/badge/Manifest-V3-black)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f7df1e)
![Works on](https://img.shields.io/badge/Works%20on-Chrome%20%7C%20Edge%20%7C%20Brave-blue)
![License](https://img.shields.io/badge/License-MIT-green)

A browser extension that saves the tabs you choose as a named study list, and brings them all back with one click.

Built from scratch with **Manifest V3 and vanilla JavaScript**. No frameworks, no backend, no tracking.

![Tab Saver demo](docs/demo.gif)

## The problem

While studying or researching, I keep 10 to 15 tabs open for one topic. When I close the browser, I lose them. Bookmarking each page by hand is slow.

**Tab Saver fixes this in three clicks:** tick the tabs, name the list, save. Later, press Open and the whole set returns in a new window.

## Features

| Feature | What it does |
|---|---|
| Pick tabs | Shows all open tabs with tick boxes, and saves only the ticked ones |
| Named lists | Keeps each set under a name, with a live count badge |
| One-click restore | Opens every saved page together in a new window |
| Delete with confirmation | Removes a list after a "Sure?" prompt |
| Persistent storage | Lists stay after the popup or browser is closed |
| Private by design | All data stays on your device |

## Architecture

```mermaid
flowchart LR
    U([User]) --> P["popup.html<br/>Lists / Save / Help"]
    C["popup.css<br/>neo-brutalist theme"] -.styles.-> P
    P --> J["popup.js<br/>app logic"]
    M["manifest.json<br/>permissions: tabs, storage"] -.allows.-> J

    J -->|"chrome.tabs.query"| T[("Open tabs")]
    J -->|"chrome.storage.local get / set"| S[("Saved lists")]
    J -->|"chrome.windows.create"| W["New window with saved tabs"]
```

### How saving works

```mermaid
sequenceDiagram
    actor User
    participant UI as popup.html
    participant JS as popup.js
    participant API as Browser APIs

    User->>UI: Open the Save tab
    UI->>JS: onchange event
    JS->>API: tabs.query (current window)
    API-->>JS: list of open tabs
    JS-->>UI: render tick boxes (http/https only)
    User->>UI: Tick tabs, type a name, press Save
    JS->>API: storage.local.set (lists)
    JS-->>UI: refresh Lists and badge count
```

### Data model

Everything lives in one key, `lists`, inside `chrome.storage.local`:

```json
{
  "lists": [
    {
      "name": "Python study",
      "tabs": [
        { "title": "Python docs", "url": "https://docs.python.org/3/" },
        { "title": "PyTorch tutorials", "url": "https://pytorch.org/tutorials/" }
      ]
    }
  ]
}
```

## Design decisions

- **Manifest V3.** It is the current standard, and the Edge store accepts only V3 for new extensions.
- **Least permissions.** Only `tabs` (to read open tabs) and `storage` (to save lists). No host permissions, no network calls.
- **`textContent`, never `innerHTML`, for tab titles.** A web page title can contain anything, so it is never inserted as HTML. This avoids script injection through a page title.
- **Only `http` and `https` pages are saved.** Browsers do not let extensions reopen internal pages such as `chrome://` or `brave://`.
- **Prefixed CSS classes (`nb-`, `ts-`).** Prevents style clashes between the UI components.
- **No `<form>` tag.** A form submit would reload the popup and close it.

## Install (free, 1 minute)

Works on any Chromium browser: Chrome, Edge, Brave.

1. Download this repo: **Code → Download ZIP**, then unzip it.
2. Open the extensions page:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
   - Brave: `brave://extensions`
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select the `tab-saver` folder (the one that contains `manifest.json`).
5. Click the puzzle icon and pin **Tab Saver**.

## How to use

1. Open some websites in one window.
2. Click the Tab Saver icon, then the **Save** tab.
3. Untick any tab you do not want, type a list name, and press **Save selected tabs**.
4. In **Lists**, press **Open** to restore the whole set, or **X** to delete it.

## Project structure

```
tab-saver/
├── manifest.json    # extension config, permissions, icons
├── popup.html       # UI structure (3 views: Lists, Save, Help)
├── popup.css        # styling and animations
├── popup.js         # logic: query tabs, save, render, open, delete
├── icon16.png
├── icon48.png
└── icon128.png
```

## Limitations (honest notes)

- Lists are stored on one device only. There is no sync across browsers or laptops yet.
- You can delete a whole list, but not remove a single tab from a saved list yet.
- Only normal web pages (`http` and `https`) are supported.
- No automated tests yet.

## Roadmap

- [ ] Remove a single tab from a saved list
- [ ] Rename a list
- [ ] Export and import lists as JSON
- [ ] Search inside saved lists
- [ ] Sync across devices with `chrome.storage.sync`
- [ ] Unit tests for the save and delete logic
- [ ] Publish on Microsoft Edge Add-ons

## What I learned

- How a Manifest V3 extension is structured: manifest, popup, permissions
- Working with the `tabs`, `storage` and `windows` browser APIs, and with async/await
- Building UI by hand with DOM methods, and escaping untrusted text safely
- Planning small features and shipping one at a time

## Credits

UI components adapted from [Uiverse.io](https://uiverse.io), used under the MIT License:

- Card by [0xnihilism](https://uiverse.io/0xnihilism/average-mole-62)
- Tab switcher by [Pradeepsaranbishnoi](https://uiverse.io/Pradeepsaranbishnoi/heavy-dragonfly-92)

## Author

**Vishal**
GitHub: [YOUR-USERNAME](https://github.com/YOUR-USERNAME)

## License

MIT. See `LICENSE`.
