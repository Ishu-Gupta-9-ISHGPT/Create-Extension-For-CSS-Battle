document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("login");
  const statusBox = document.getElementById("status");
  const darkModeToggle = document.getElementById("darkMode"); // Make sure your HTML has this checkbox

  // -------------------------------
  // 🔑 Update UI based on stored GitHub token
  // -------------------------------
  chrome.storage.sync.get("githubToken", ({ githubToken }) => {
    if (githubToken) {
      statusBox.textContent = "✅ Logged in with GitHub!";
      statusBox.style.background = "#bbf7d0";
      statusBox.style.color = "#166534";
      loginBtn.disabled = true;
    }
  });

  // -------------------------------
  // 🔑 GitHub login handler
  // -------------------------------
  loginBtn.addEventListener("click", () => {
    chrome.runtime.sendMessage({ type: "LOGIN_GITHUB" }, (response) => {
      if (chrome.runtime.lastError) {
        statusBox.textContent = "⚠️ Something went wrong.";
        statusBox.style.background = "#fef3c7";
        statusBox.style.color = "#78350f";
        return;
      }
      if (response?.success) {
        statusBox.textContent = "✅ Logged in with GitHub!";
        statusBox.style.background = "#bbf7d0";
        statusBox.style.color = "#166534";
        loginBtn.disabled = true;
      } else {
        statusBox.textContent = "❌ Login failed.";
        statusBox.style.background = "#fecaca";
        statusBox.style.color = "#7f1d1d";
      }
    });
  });

  // -------------------------------
  // 🌙 Dark Mode
  // -------------------------------
  const applyDarkMode = (enabled) => {
    document.body.classList.toggle("dark", enabled);
    if (darkModeToggle) darkModeToggle.checked = enabled;
  };

  // Load saved preference
  chrome.storage.sync.get("darkMode", (data) => applyDarkMode(data.darkMode));

  // Listen for toggle changes
  if (darkModeToggle) {
    darkModeToggle.addEventListener("change", () => {
      const enabled = darkModeToggle.checked;
      chrome.storage.sync.set({ darkMode: enabled });
      applyDarkMode(enabled);
    });
  }
});
