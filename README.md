Here’s a ready-to-copy `README.md` for your project:

```markdown
# ⚡ CSSBattle → GitHub Committer

A Chrome extension that lets you commit your **CSSBattle** solutions directly to GitHub.  
Automatically formats and commits code, organizes by battle, and supports daily challenges.

---

## 🚀 Features

- Commit code from CSSBattle directly to your GitHub repository.
- Supports multiple commits for the same battle.
- Automatically organizes solutions by **battle ID** or **daily challenge date**.
- Optional dark mode for the popup.
- Shows success/failure notifications using toasts.

---

## 📦 Installation (Developer Mode)

1. Clone or download this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select this project folder.
5. Open [CSSBattle](https://cssbattle.dev/play) and login via the popup to start committing.

---

## 🔑 GitHub OAuth Setup

1. Create a new OAuth app in [GitHub Developer Settings](https://github.com/settings/developers).
2. Set the **Authorization callback URL** to:
```

chrome-extension://\<YOUR_EXTENSION_ID>/github

```
3. Copy your **Client ID** and **Client Secret** into `.env` for the backend server:
```

CLIENT_ID=\<your_client_id>
CLIENT_SECRET=\<your_client_secret>
PORT=4000
REDIRECT_URI=https\://\<your_extension_id>.chromiumapp.org/
GITHUB_AUTH_SERVER=[http://localhost:4000](http://localhost:4000)

````

---

## 🛠 Backend Server

This project requires a simple Express server for GitHub OAuth token exchange.

```bash
npm install
node server.js
````

Server runs on `http://localhost:4000` by default.

---

## ⚙️ How to Use

1. Open the extension popup and click **Login with GitHub**.
2. Open a CSSBattle challenge.
3. Write your CSS solution.
4. Click **Submit** → the solution is automatically committed to your GitHub repository:

   - **Folder per battle ID**.
   - **Daily challenge folder** uses the current date.

---

## 🗂 Repository Structure

- `background.js` – Handles GitHub OAuth and commits.
- `content.js` – Captures CSSBattle solutions and sends to background.
- `popup.html` & `popup.js` – Popup interface for login and dark mode.
- `server.js` – Express server for OAuth token exchange.
- `.env` – GitHub client credentials and server config.

---

## 📌 Notes

- The extension currently works on Chrome and other Chromium-based browsers.
- Firefox or Edge versions can be created with minimal changes.
- For daily challenges, commits are stored by **YYYY-MM-DD** folder.

---

## 💡 Contribution

Feel free to submit issues or pull requests.

---

## 📜 License

MIT License

```

You can directly copy and paste this into a `README.md` file in your project.
```
