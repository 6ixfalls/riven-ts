import { createAuthClient } from "better-auth/react";

import { authClientOptions } from "./client-options.ts";

// Browser requests use the public, same-origin /api/auth proxy.
export const authClient = createAuthClient(authClientOptions);

export type User = typeof authClient.$Infer.Session.user;

export type Session = typeof authClient.$Infer.Session;
