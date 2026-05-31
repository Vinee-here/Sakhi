import { useEffect } from "react";

import { getChatbaseToken } from "@/lib/api/chatbase.functions";
import { initChatbaseStub, loadChatbaseEmbed } from "@/lib/chatbase";

export function ChatbaseWidget() {
  useEffect(() => {
    initChatbaseStub();

    const boot = () => loadChatbaseEmbed();
    if (document.readyState === "complete") {
      boot();
    } else {
      window.addEventListener("load", boot);
    }

    void getChatbaseToken()
      .then(({ token }) => {
        if (token && window.chatbase) {
          window.chatbase("identify", { token });
        }
      })
      .catch(() => {
        // Anonymous chat still works without identity
      });

    return () => {
      window.removeEventListener("load", boot);
    };
  }, []);

  return null;
}
