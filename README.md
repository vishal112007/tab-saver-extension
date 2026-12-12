Tab Saver

Show Image Show Image Show Image Show Image

A browser extension that saves the tabs you choose as a named study list, and brings them all back with one click.

Built from scratch with Manifest V3 and vanilla JavaScript. No frameworks, no backend, no tracking.

<!-- Replace with your real demo GIF. Record the popup with ScreenToGif (free). -->

Tab Saver demo

The problem

While studying or researching, I keep 10 to 15 tabs open for one topic. When I close the browser, I lose them. Bookmarking each page by hand is slow.

Tab Saver fixes this in three clicks: tick the tabs, name the list, save. Later, press Open and the whole set returns in a new window.

Features
Feature	What it does
Pick tabs	Shows all open tabs with tick boxes, and saves only the ticked ones
Named lists	Keeps each set under a name, with a live count badge
One-click restore	Opens every saved page together in a new window
Delete with confirmation	Removes a list after a "Sure?" prompt
Persistent storage	Lists stay after the popup or browser is closed
Private by design	All data stays on your device
Architecture
styles
allows
chrome.tabs.query
chrome.storage.local get / set
chrome.windows.create
User
popup.html Lists / Save / Help
popup.css neo-brutalist theme
popup.js app logic
manifest.json permissions: tabs, storage
Open tabs
Saved lists
New window with saved tabs
How saving works
Browser APIs
popup.js
popup.html
Browser APIs
popup.js
popup.html
User
Open the Save tab
onchange event
tabs.query (current window)
list of open tabs
render tick boxes (http/https only)
Tick tabs, type a name, press Save
storage.local.set (lists)
refresh Lists and badge count
User
Data model

Everything lives in one key, lists, inside chrome.storage.local:

json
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
Design decisions
Manifest V3. It is the current standard, and the Edge store accepts only V3 for new extensions.
Least permissions. Only tabs (to read open tabs) and storage (to save lists). No host permissions, no network calls.
textContent, never innerHTML, for tab titles. A web page title can contain anything, so it is never inserted as HTML. This avoids script injection through a page title.
Only http and https pages are saved. Browsers do not let extensions reopen internal pages such as chrome:// or brave://.
Prefixed CSS classes (nb-, ts-). Prevents style clashes between the UI components.
No <form> tag. A form submit would reload the popup and close it.
Install (free, 1 minute)

Works on any Chromium browser: Chrome, Edge, Brave.

Download this repo: Code → Download ZIP, then unzip it.
Open the extensions page:
Chrome: chrome://extensions
Edge: edge://extensions
Brave: brave://extensions
Turn on Developer mode.
Click Load unpacked and select the tab-saver folder (the one that contains manifest.json).
Click the puzzle icon and pin Tab Saver.
How to use
Open some websites in one window.
Click the Tab Saver icon, then the Save tab.
Untick any tab you do not want, type a list name, and press Save selected tabs.
In Lists, press Open to restore the whole set, or X to delete it.
Project structure
tab-saver/
├── manifest.json    # extension config, permissions, icons
├── popup.html       # UI structure (3 views: Lists, Save, Help)
├── popup.css        # styling and animations
├── popup.js         # logic: query tabs, save, render, open, delete
├── icon16.png
├── icon48.png
└── icon128.png
Limitations (honest notes)
Lists are stored on one device only. There is no sync across browsers or laptops yet.
You can delete a whole list, but not remove a single tab from a saved list yet.
Only normal web pages (http and https) are supported.
No automated tests yet.
Roadmap
[ ] Remove a single tab from a saved list
[ ] Rename a list
[ ] Export and import lists as JSON
[ ] Search inside saved lists
[ ] Sync across devices with chrome.storage.sync
[ ] Unit tests for the save and delete logic
[ ] Publish on Microsoft Edge Add-ons
What I learned
How a Manifest V3 extension is structured: manifest, popup, permissions
Working with the tabs, storage and windows browser APIs, and with async/await
Building UI by hand with DOM methods, and escaping untrusted text safely
Planning small features and shipping one at a time
Credits

UI components adapted from Uiverse.io, used under the MIT License:

Card by 0xnihilism
Tab switcher by Pradeepsaranbishnoi
Author

Vishal GitHub: YOUR-USERNAME

License

MIT. See LICENSE.
