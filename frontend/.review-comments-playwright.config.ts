import { defineConfig } from "@playwright/test";
import original from "./playwright.config";

export default defineConfig({
  ...original,
  use: {
    ...original.use,
    baseURL: "http://127.0.0.1:55057",
    storageState: {
      cookies: [],
      origins: [{ origin: "http://127.0.0.1:55057", localStorage: [
        { name: "relay.welcome-seen", value: "true" },
        { name: "relay.tour-seen", value: "true" },
      ] }],
    },
  },
  webServer: {
    ...original.webServer,
    command: "uv run python -m tests.e2e_server --port 55057",
    cwd: "..",
    url: "http://127.0.0.1:55057/api/auth",
    reuseExistingServer: false,
  },
});
