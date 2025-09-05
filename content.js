// -------------------------------
// Content Script for CSSBattle → GitHub
// -------------------------------

console.log("✅ Content script loaded");

// Format code helper
function formatCode(code) {
  try {
    // Convert single-line CSS into readable format
    let formatted = code;

    // Add newlines after closing tags
    formatted = formatted.replace(/>/g, ">\n");

    // Add newlines before style tag
    formatted = formatted.replace(/<style/g, "\n<style");

    // Format CSS properties
    if (formatted.includes("<style>")) {
      const [html, css] = formatted.split("<style>");
      const formattedCss = css
        .replace(/}/g, "}\n") // Add newline after closing brace
        .replace(/{/g, " {\n  ") // Add newline and indent after opening brace
        .replace(/;/g, ";\n  ") // Add newline and indent after each property
        .replace(/\s+}/g, "\n}") // Clean up spaces before closing brace
        .replace(/\n\s*\n/g, "\n") // Remove extra empty lines
        .trim();

      formatted = `${html}<style>\n  ${formattedCss}\n</style>`;
    }

    return formatted;
  } catch (err) {
    console.warn("⚠️ Formatting failed, using original code:", err);
    return code;
  }
}

// Toast helper
function showToast(message, success = true) {
  const toastContainerId = "cssbattle-toast-container";
  let container = document.getElementById(toastContainerId);
  if (!container) {
    container = document.createElement("div");
    container.id = toastContainerId;
    container.style.position = "fixed";
    container.style.bottom = "20px";
    container.style.right = "20px";
    container.style.zIndex = "9999";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.textContent = message;
  toast.style.background = success ? "#22c55e" : "#ef4444";
  toast.style.color = "#fff";
  toast.style.padding = "8px 12px";
  toast.style.marginTop = "8px";
  toast.style.borderRadius = "6px";
  toast.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
  toast.style.fontSize = "14px";
  toast.style.fontFamily = "sans-serif";
  toast.style.transition = "opacity 0.3s";
  toast.style.opacity = "1";
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Get folder name based on battle type
function getBattleFolder() {
  const path = window.location.pathname;
  const dailyChallengeId = "bfj4QN1ZXrfVFgbEKgW2";
  const match = path.match(/\/play\/([\w-]+)/);

  if (match && match[1] === dailyChallengeId) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    return `daily-${yyyy}-${mm}-${dd}`; // daily folder
  }

  return match ? `battle-${match[1]}` : "unknown";
}

// Attach listener to submit button
function attachSubmitListener() {
  const submitBtn = document.querySelector("button.button.button--primary");
  if (!submitBtn) return false;

  submitBtn.addEventListener("click", () => {
    const editor = document.querySelector(".cm-content");
    const code = editor ? editor.innerText.trim() : "";
    if (!code) return showToast("❌ Could not read code", false);

    // Format the code
    const formattedCode = formatCode(code);

    const folder = getBattleFolder();
    const filename = `${folder}/battle-${Date.now()}.html`;

    // Send code to background.js for commit
    chrome.runtime.sendMessage(
      {
        type: "COMMIT_CODE",
        payload: {
          filename,
          content: formattedCode,
        },
      },
      (response) => {
        if (response?.error) {
          showToast("❌ Commit failed: " + response.error, false);
        } else {
          showToast(`✅ Code committed to ${folder}!`);
        }
      }
    );
  });

  return true;
}

// Try immediately
if (!attachSubmitListener()) {
  // Observe for dynamic pages
  const observer = new MutationObserver(() => {
    if (attachSubmitListener()) observer.disconnect();
  });
  observer.observe(document.body, { childList: true, subtree: true });
}
