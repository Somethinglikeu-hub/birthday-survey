# Birthday Survey

A survey page for guests and a results page for the host. Both are static files, so GitHub Pages can serve them. Nothing is uploaded: each guest downloads their answers as a file and sends it to the host.

## Features

- **Survey** (`index.html`): 10 questions with progress tracking
- **Results** (`admin.html`): statistics, charts, response table, CSV export
- **No server, no accounts, no tokens**

## Setup

1. Push this repo to GitHub.
2. Go to Settings → Pages and choose "Deploy from a branch", branch `master`, folder `/ (root)`.
3. The survey is at `https://YOUR_USERNAME.github.io/REPO_NAME/`, the results page at `https://YOUR_USERNAME.github.io/REPO_NAME/admin.html`.

## Use

1. Guests open the survey, answer, and download their response file.
2. They send the file to the host privately, for example by message or email.
3. The host opens `admin.html` and selects all received files at once.

The results page keeps the files only in the open tab. After a reload, select them again, or export a CSV first.

Older responses stored as GitHub Issues can still be read: save the issue text as a `.md` file and select it together with the others.

## Privacy

- Response files contain the guest's name and email. Ask guests to send them privately.
- **Never put a GitHub token in these pages.** Everyone who opens the page can read it. Earlier versions did, and the old token stays visible in the Git history, so it must be revoked at <https://github.com/settings/tokens>.

## Customizing Questions

Edit the `questions` array in `index.html`:

```javascript
const questions = [
    { id: 'q1', type: 'text', label: 'Your question?', required: true, placeholder: '...' },
    { id: 'q2', type: 'select', label: 'Choose one:', required: true, options: ['A', 'B', 'C'] },
    { id: 'q3', type: 'radio', label: 'Pick one:', required: true, options: ['X', 'Y', 'Z'] },
    { id: 'q4', type: 'rating', label: 'Rate 1-5:', required: true, min: 1, max: 5 },
    { id: 'q5', type: 'textarea', label: 'Long answer:', required: false, placeholder: '...' },
];
```

Then update `admin.html` - add the new field to `questionLabels` object.

## Question Types

| Type | Description |
|------|-------------|
| `text` | Single-line text input |
| `email` | Email input with validation |
| `select` | Dropdown select |
| `radio` | Card-style radio buttons |
| `rating` | Star rating (1-5) |
| `textarea` | Multi-line text |

## Local Testing

```bash
npx serve .
# or
python -m http.server 8000
```

Open `http://localhost:8000` and `http://localhost:8000/admin.html`

## Tech

Plain HTML, CSS and JavaScript without a build step. Charts use Chart.js from a CDN.

## License

MIT - Feel free to use for your birthday celebration!
