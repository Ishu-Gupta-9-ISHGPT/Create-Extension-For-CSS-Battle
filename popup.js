document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("login");
  const darkModeToggle = document.getElementById("darkMode");
  const statusBox = document.getElementById("status");

  // -------------------------------
  // 🔑 GitHub Login
  // -------------------------------
  const handleLogin = () => {
    chrome.runtime.sendMessage({ type: "LOGIN_GITHUB" }, (response) => {
      if (chrome.runtime.lastError) {
        console.warn("Runtime error:", chrome.runtime.lastError.message);
        statusBox.textContent = "⚠️ Something went wrong. Try again.";
        statusBox.style.background = "#fef3c7";
        statusBox.style.color = "#78350f";
        return;
      }

      if (response?.success) {
        statusBox.textContent = "✅ Logged in with GitHub!";
        statusBox.style.background = "#bbf7d0";
        statusBox.style.color = "#166534";
      } else {
        statusBox.textContent = "❌ Login failed. Try again.";
        statusBox.style.background = "#fecaca";
        statusBox.style.color = "#7f1d1d";
      }
    });
  };

  if (loginBtn) {
    loginBtn.addEventListener("click", handleLogin);
  }

  // -------------------------------
  // 🌙 Dark Mode Toggle
  // -------------------------------
  const applyDarkMode = (enabled) => {
    document.body.classList.toggle("dark", enabled);
    if (darkModeToggle) darkModeToggle.checked = enabled;
  };

  // Load saved preference
  chrome.storage.sync.get("darkMode", (data) => {
    applyDarkMode(data.darkMode);
  });

  // Listen for toggle changes
  if (darkModeToggle) {
    darkModeToggle.addEventListener("change", () => {
      const enabled = darkModeToggle.checked;
      chrome.storage.sync.set({ darkMode: enabled });
      applyDarkMode(enabled);
    });
  }
});
