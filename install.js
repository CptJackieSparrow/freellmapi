module.exports = {
  run: [
    // 1. Clone the repo
    {
      method: "shell.run",
      params: {
        message: "git clone https://github.com/tashfeenahmed/freellmapi.git",
      },
    },
    // 2. Install dependencies
    {
      method: "shell.run",
      params: {
        path: "freellmapi",
        message: "npm install",
      },
    },
    // 3. Copy .env.example → .env
    {
      method: "fs.copy",
      params: {
        src: "freellmapi/.env.example",
        dest: "freellmapi/.env",
      },
    },
    // 4. Generate and append a random ENCRYPTION_KEY
    {
      method: "shell.run",
      params: {
        path: "freellmapi",
        message: [
          "node -e \"const fs=require('fs'); const key=require('crypto').randomBytes(32).toString('hex'); const env=fs.readFileSync('.env','utf8'); if(!env.includes('ENCRYPTION_KEY=')) { fs.appendFileSync('.env', '\\nENCRYPTION_KEY=' + key); console.log('ENCRYPTION_KEY written to .env'); } else { console.log('ENCRYPTION_KEY already set, skipping.'); }\""
        ].join(""),
      },
    },
    {
      method: "notify",
      params: {
        html: "✅ FreeLLM API installed! Click <b>Start</b> to launch.",
      },
    },
  ],
}
