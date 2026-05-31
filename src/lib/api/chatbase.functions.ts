import { createServerFn } from "@tanstack/react-start";

import { getServerConfig } from "../config.server";
import { signJwt } from "../jwt.server";

type ChatbaseUser = {
  id: string;
  email?: string;
};

async function getSignedInUser(): Promise<ChatbaseUser | null> {
  // Wire this up when site auth is added (session cookie, OAuth, etc.)
  return null;
}

export const getChatbaseToken = createServerFn({ method: "GET" }).handler(async () => {
  const { chatbotIdentitySecret } = getServerConfig();

  if (!chatbotIdentitySecret) {
    return { token: null as string | null };
  }

  const user = await getSignedInUser();
  if (!user) {
    return { token: null as string | null };
  }

  const token = await signJwt(
    {
      user_id: user.id,
      email: user.email,
    },
    chatbotIdentitySecret,
  );

  return { token };
});
