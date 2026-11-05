import { ac, admin, manager, user } from "@repo/util-auth/access-control";

import { passkeyClient } from "@better-auth/passkey/client";
import {
  adminClient,
  lastLoginMethodClient,
  usernameClient,
} from "better-auth/client/plugins";

export const authClientOptions = {
  plugins: [
    usernameClient(),
    adminClient({
      ac,
      roles: {
        admin,
        manager,
        user,
      },
    }),
    lastLoginMethodClient(),
    passkeyClient(),
  ],
};
