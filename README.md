# ⚡ CSSBattle → GitHub Committer

A Chrome extension to commit your **CSSBattle** solutions directly to GitHub with automatic organization and multiple commit support.

![Extension Demo](https://img.shields.io/badge/Chrome-Extension-blue?style=for-the-badge&logo=googlechrome)
![GitHub](https://img.shields.io/badge/GitHub-Integration-black?style=for-the-badge&logo=github)
![CSS](https://img.shields.io/badge/CSSBattle-Solutions-orange?style=for-the-badge&logo=css3)

---

## 🚀 Features

- **🎯 Direct Integration**: Commit CSSBattle solutions directly from the challenge page
- **📁 Smart Organization**: Automatically organizes commits by battle ID or daily challenge date
- **🔄 Multiple Commits**: Allows multiple commits for the same battle (for improvements)
- **🌙 Dark Mode**: Optional dark mode for the popup interface
- **📱 Toast Notifications**: Success/failure notifications for every commit
- **🔐 Secure OAuth**: GitHub OAuth integration with token management
- **📊 Battle Tracking**: Keeps track of completed battles and solutions

---

## 📦 Installation

### Option 1: Chrome Web Store (Coming Soon)
*Extension will be available on Chrome Web Store soon*

### Option 2: Developer Mode (Current)

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/cssbattle-github-committer.git
   cd cssbattle-github-committer
   ```

2. **Open Chrome Extensions**
   - Navigate to `chrome://extensions/`
   - Enable **Developer mode** (top right toggle)

3. **Load the Extension**
   - Click **Load unpacked**
   - Select the project folder

4. **Pin the Extension**
   - Click the extension puzzle icon in Chrome toolbar
   - Pin "CSSBattle → GitHub Committer" for easy access

---

## 🔑 GitHub OAuth Setup

### Step 1: Create OAuth App

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click **OAuth Apps** → **New OAuth App**
3. Fill in the details:
   - **Application name**: `CSSBattle GitHub Committer`
   - **Homepage URL**: `https://github.com/yourusername/cssbattle-github-committer`
   - **Application description**: `Chrome extension for committing CSSBattle solutions`
   - **Authorization callback URL**: 
     ```
     chrome-extension://YOUR_EXTENSION_ID/
     ```

### Step 2: Get Extension ID

1. Go to `chrome://extensions/`
2. Find "CSSBattle → GitHub Committer"
3. Copy the **ID** (looks like: `abcdefghijklmnopqrstuvwxyz123456`)

### Step 3: Update OAuth App

1. Replace `YOUR_EXTENSION_ID` in the callback URL with your actual extension ID
2. Save the OAuth app settings

### Step 4: Backend Server Setup

Create a `.env` file in the project root:

```env
CLIENT_ID=your_github_oauth_client_id
CLIENT_SECRET=your_github_oauth_client_secret
PORT=4000
REDIRECT_URI=chrome-extension://YOUR_EXTENSION_ID/
GITHUB_AUTH_SERVER=http://localhost:4000
```

---

## 🛠 Backend Server

The extension requires a local backend server to handle GitHub OAuth token exchange securely.

### Installation

```bash
# Install dependencies
npm install express cors dotenv axios

# Start the server
node server.js
```

The server will run at `http://localhost:4000`

### Server Features

- **OAuth Token Exchange**: Handles the GitHub OAuth flow
- **CORS Support**: Allows extension to communicate with server
- **Error Handling**: Proper error responses for debugging
- **Security**: Client secret stays on server-side only

---

## ⚙️ How to Use

### Initial Setup

1. **Start Backend Server**
   ```bash
   node server.js
   ```

2. **Open Extension Popup**
   - Click the extension icon in Chrome toolbar
   - Click **Login with GitHub**
   - Complete OAuth authorization

### Using the Extension

1. **Navigate to CSSBattle**
   - Go to [CSSBattle](https://cssbattle.dev/play)
   - Select any battle or daily challenge

2. **Write Your Solution**
   - Code your CSS solution in the editor
   - Test until you're satisfied

3. **Auto-Commit**
   - Click **Submit** on CSSBattle
   - Extension automatically detects submission
   - Solution is committed to your GitHub repository



---

## 🗂 Project Structure

```
cssbattle-github-committer/
├── manifest.json          # Extension manifest
├── background.js           # Service worker for GitHub API
├── content.js             # Content script for CSSBattle
├── popup.html             # Popup interface
├── popup.js               # Popup logic
├── server.js              # OAuth server
├── package.json           # Node.js dependencies
├── .env                   # Environment variables
└── README.md             # This file
```

---

## 🎨 Features in Detail

### Smart Organization
- **Battle Solutions**: Stored in `battles/battle-XXX/` folders
- **Daily Challenges**: Stored in `daily-challenges/YYYY-MM-DD/` folders
- **Multiple Solutions**: Numbered incrementally (`solution-1.css`, `solution-2.css`)


### Commit Messages
Automatic commit messages follow the pattern:
```
Commit from CSSBattle 🚀
```

---

## 🔧 Configuration

### Extension Settings
Access via popup menu:
- **Repository Name**: Choose your target repository
- **Branch**: Select branch (default: `main`)
- **Dark Mode**: Toggle UI theme
- **Auto-commit**: Enable/disable automatic commits

### GitHub Repository Settings
- **Repository**: Must be public or you must have write access
- **Branch Protection**: Extension respects branch protection rules
- **File Organization**: Customizable folder structure

---

## 🐛 Troubleshooting

### Common Issues

**❌ "Authentication failed"**
- Check if GitHub OAuth app is configured correctly
- Verify extension ID in callback URL
- Ensure backend server is running

**❌ "Repository not found"**
- Verify repository name spelling
- Check if repository exists and is accessible
- Confirm GitHub token has necessary permissions

**❌ "Commit failed"**
- Check internet connection
- Verify GitHub API rate limits
- Ensure repository branch exists


---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Ways to Contribute
- 🐛 **Bug Reports**: Report issues on GitHub
- ✨ **Feature Requests**: Suggest new features
- 💻 **Code Contributions**: Submit pull requests
- 📚 **Documentation**: Improve docs and README
- 🎨 **UI/UX**: Enhance the popup interface

### Development Setup

1. **Fork the repository**
2. **Create feature branch**
   ```bash
   git checkout -b feature/awesome-feature
   ```
3. **Make changes and test**
4. **Submit pull request**

### Code Style
- Use ESLint configuration provided
- Follow existing code patterns
- Add comments for complex logic
- Test thoroughly before submitting

---



---

Made with ❤️ for the CSSBattle community
