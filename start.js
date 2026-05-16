module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        path: "freellmapi",
        message: "npm run dev",
        // Keep the terminal open so you can see logs
        on: [
          {
            // Detect when the server is ready and open the dashboard
            event: "/localhost:[0-9]+/",
            action: {
              method: "browser.open",
              params: {
                url: "http://localhost:3000",
              },
            },
          },
        ],
      },
    },
  ],
}
