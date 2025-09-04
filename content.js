// content.js
window.addEventListener("load", () => {
  // Select the submit button
  const submitBtn = document.querySelector("button.button.button--primary");

  if (!submitBtn) {
    console.warn("⚠️ Submit button not found");
    return;
  }

  // Create a toast container
  let toastContainer = document.createElement("div");
  toastContainer.style.position = "fixed";
  toastContainer.style.bottom = "20px";
  toastContainer.style.right = "20px";
  toastContainer.style.zIndex = "9999";
  document.body.appendChild(toastContainer);

  function showToast(message, success = true) {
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
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // Attach click listener to the submit button
  submitBtn.addEventListener("click", () => {
    const editor = document.querySelector(".cm-content");
    const code = editor ? editor.innerText.trim() : "";
    if (!code) return console.error("❌ Could not read code");

    // Format the code before sending
    let formattedCode = code;
    // try {
    //   formattedCode = prettier.format(code, {
    //     parser: "html",
    //     plugins: prettierPlugins,
    //     tabWidth: 2,
    //     useTabs: false,
    //   });
    // } catch (err) {
    //   console.warn("Formatting failed, using raw code");
    // }

    chrome.runtime.sendMessage({
      type: "COMMIT_CODE",
      payload: {
        filename: `battle-${Date.now()}.html`,
        content: formattedCode,
      },
    });
  });
});
