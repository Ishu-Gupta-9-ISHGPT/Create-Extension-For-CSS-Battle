console.log("✅ Background script running");

// -------------------------------
// GitHub OAuth login
// -------------------------------
const GITHUB_AUTH_SERVER = "http://localhost:4000";

function loginWithGitHub(sendResponse) {
  const CLIENT_ID = "Ov23liHMXYuY9HJPLAuO";
  const REDIRECT_URI = chrome.identity.getRedirectURL("github");

  const authUrl = `https://github.com/login/oauth/authorize?client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(
    REDIRECT_URI
  )}&scope=repo`;

  chrome.identity.launchWebAuthFlow(
    { url: authUrl, interactive: true },
    async (redirectUrl) => {
      if (chrome.runtime.lastError || !redirectUrl)
        return sendResponse({ success: false });

      const code = new URL(redirectUrl).searchParams.get("code");
      if (!code) return sendResponse({ success: false });

      try {
        const res = await fetch(`${GITHUB_AUTH_SERVER}/auth/github`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code }),
        });
        const data = await res.json();
        if (data.access_token) {
          chrome.storage.sync.set({ githubToken: data.access_token }, () =>
            sendResponse({ success: true })
          );
        } else sendResponse({ success: false });
      } catch (err) {
        console.error(err);
        sendResponse({ success: false });
      }
    }
  );

  return true;
}

// -------------------------------
// Ensure repo exists and commit
// -------------------------------
async function ensureRepo(token, repoName) {
  const user = await (
    await fetch("https://api.github.com/user", {
      headers: { Authorization: `Bearer ${token}` },
    })
  ).json();
  const username = user.login;
  const repoRes = await fetch(
    `https://api.github.com/repos/${username}/${repoName}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  if (repoRes.ok) return { username, repoName };

  const createRes = await fetch("https://api.github.com/user/repos", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name: repoName, private: false, auto_init: true }),
  });
  if (!createRes.ok) throw new Error("Repo creation failed");
  return { username, repoName };
}

function commitCode(filename, content, sendResponse) {
  chrome.storage.sync.get("githubToken", async ({ githubToken }) => {
    if (!githubToken) return sendResponse({ error: "No token" });
    try {
      const { username, repoName } = await ensureRepo(
        githubToken,
        "cssbattle-solutions"
      );
      const apiUrl = `https://api.github.com/repos/${username}/${repoName}/contents/${filename}`;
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
          message: "Commit from CSSBattle 🚀",
          content: btoa(unescape(encodeURIComponent(content))),
          sha,
          branch: "main",
        }),
      });

      sendResponse(await res.json());
    } catch (err) {
      sendResponse({ error: err.message });
    }
  });
}

// -------------------------------
// Listener
// -------------------------------
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "LOGIN_GITHUB") return loginWithGitHub(sendResponse);
  if (msg.type === "COMMIT_CODE")
    return commitCode(msg.payload.filename, msg.payload.content, sendResponse);
  return false;
});
