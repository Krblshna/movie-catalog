import { Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import { QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Router } from "./Router.tsx";
import { queryClient } from "./config/queryClient.ts";

import "$/assets/scss/app.scss";

async function enableMocking() {
  const { worker } = await import("./mocks/browser.ts");

  return worker.start({ onUnhandledRequest: "bypass" });
}

enableMocking().then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <Theme accentColor="indigo" appearance="dark">
        <QueryClientProvider client={queryClient}>
          <Router />
        </QueryClientProvider>
      </Theme>
    </StrictMode>,
  );
});
