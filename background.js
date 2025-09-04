// ✅ Background.js for CSSBattle GitHub Committer (Manifest V3)

console.log("✅ Background script running");

// -------------------------------
// Helper: Ensure repo exists
// -------------------------------
async function ensureRepoExists(token, repoName) {
  const userRes = await fetch("https://api.github.com/user", {
    headers: { Authorization: `Bearer ${token}` },
  });
  const userData = await userRes.json();
  if (!userData.login) throw new Error("❌ Failed to get GitHub username");

  const username = userData.login;

  const repoRes = await fetch(
    `https://api.github.com/repos/${username}/${repoName}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  if (repoRes.ok) return { username, repo: repoName };

  // Create repo if it doesn't exist
  const createRes = await fetch("https://api.github.com/user/repos", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name: repoName, private: false, auto_init: true }),
  });

  const repoData = await createRes.json();
  if (!createRes.ok)
    throw new Error(`Repo creation failed: ${JSON.stringify(repoData)}`);

  return { username, repo: repoName };
}

// -------------------------------
// Commit code to GitHub
// -------------------------------
function commitToGitHub(filename, content, sendResponse) {
  chrome.storage.sync.get("githubToken", async ({ githubToken }) => {
    try {
      if (!githubToken) {
        sendResponse({ error: "No GitHub token found" });
        return;
      }

      const { username, repo } = await ensureRepoExists(
        githubToken,
        "cssbattle-solutions"
      );
      const apiUrl = `https://api.github.com/repos/${username}/${repo}/contents/${filename}`;

      let sha;
      const fileRes = await fetch(apiUrl, {
        headers: { Authorization: `Bearer ${githubToken}` },
      });
      if (fileRes.ok) sha = (await fileRes.json()).sha;

      const res = await fetch(apiUrl, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${githubToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: "Commit from CSSBattle Extension 🚀",
          content: btoa(unescape(encodeURIComponent(content))),
          sha,
          branch: "main",
        }),
      });

      const result = await res.json();
      sendResponse(result);
    } catch (err) {
      sendResponse({ error: err.message });
    }
  });
}

// -------------------------------
// GitHub OAuth login
// -------------------------------
function loginWithGitHub(sendResponse) {
  const CLIENT_ID = process.env.CLIENT_ID;
  const REDIRECT_URI =
    process.env.REDIRECT_URI || chrome.identity.getRedirectURL("github");

  const authUrl = `https://github.com/login/oauth/authorize?client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(
    REDIRECT_URI
  )}&scope=repo`;

  chrome.identity.launchWebAuthFlow(
    { url: authUrl, interactive: true },
    async (redirectUrl) => {
      if (chrome.runtime.lastError || !redirectUrl) {
        sendResponse({ success: false });
        return;
      }

      const code = new URL(redirectUrl).searchParams.get("code");
      if (!code) {
        sendResponse({ success: false });
        return;
      }

      try {
        const res = await fetch(
          `${process.env.GITHUB_AUTH_SERVER}/auth/github`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code }),
          }
        );

        const data = await res.json();
        if (data.access_token) {
          chrome.storage.sync.set({ githubToken: data.access_token }, () => {
            sendResponse({ success: true });
          });
        } else sendResponse({ success: false });
      } catch (err) {
        console.error(err);
        sendResponse({ success: false });
      }
    }
  );

  return true; // keep channel open for async
}

// -------------------------------
// Message listener
// -------------------------------
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "LOGIN_GITHUB") {
    return loginWithGitHub(sendResponse);
  }

  if (msg.type === "COMMIT_CODE") {
    commitToGitHub(msg.payload.filename, msg.payload.content, sendResponse);
    return true;
  }
});
