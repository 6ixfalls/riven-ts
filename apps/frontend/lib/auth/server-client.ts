import { createAuthClient } from "better-auth/react";

import { privateEnvironment } from "#environment/private-environment.schema.ts";

import { authClientOptions } from "./client-options.ts";
import { nextCookiesClientPlugin } from "./plugins/next-cookies.ts";

// Server requests go directly to the backend, bypassing the public gateway.
export const authClient = createAuthClient({
  ...authClientOptions,
  baseURL: privateEnvironment.BACKEND_URL,
  plugins: [...authClientOptions.plugins, nextCookiesClientPlugin],
});
