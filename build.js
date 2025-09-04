const fs = require("fs");
const path = require("path");
require("dotenv").config();

// Read background.js
let backgroundJs = fs.readFileSync(
  path.join(__dirname, "background.js"),
  "utf8"
);

// Replace process.env with actual values
backgroundJs = backgroundJs.replace(
  /process\.env\.CLIENT_ID/g,
  `"${process.env.CLIENT_ID}"`
);
backgroundJs = backgroundJs.replace(
  /process\.env\.REDIRECT_URI/g,
  `"${process.env.REDIRECT_URI}"`
);
backgroundJs = backgroundJs.replace(
  /process\.env\.GITHUB_AUTH_SERVER/g,
  `"${process.env.GITHUB_AUTH_SERVER || "http://localhost:4000"}"`
);

// Write the processed file
fs.writeFileSync(path.join(__dirname, "dist", "background.js"), backgroundJs);

// Copy other files
const filesToCopy = ["manifest.json", "content.js", "popup.html", "popup.js"];
if (!fs.existsSync(path.join(__dirname, "dist"))) {
  fs.mkdirSync(path.join(__dirname, "dist"));
}

filesToCopy.forEach((file) => {
  fs.copyFileSync(
    path.join(__dirname, file),
    path.join(__dirname, "dist", file)
  );
});
