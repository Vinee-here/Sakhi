export const CHATBASE_BOT_ID = "C7qi1VOj0bQ8bEQJQoH6q";

type ChatbaseFn = {
  (...args: unknown[]): void;
  q?: unknown[][];
};

declare global {
  interface Window {
    chatbase?: ChatbaseFn;
  }
}

export function initChatbaseStub() {
  if (typeof window === "undefined") return;

  const chatbase = window.chatbase;
  if (chatbase && chatbase("getState") === "initialized") return;

  const stub: ChatbaseFn = (...args: unknown[]) => {
    if (!stub.q) stub.q = [];
    stub.q.push(args);
  };

  window.chatbase = new Proxy(stub, {
    get(target, prop) {
      if (prop === "q") return target.q;
      return (...args: unknown[]) => target(prop, ...args);
    },
  }) as ChatbaseFn;
}

export function loadChatbaseEmbed() {
  if (typeof document === "undefined") return;
  if (document.getElementById(CHATBASE_BOT_ID)) return;

  const script = document.createElement("script");
  script.src = "https://www.chatbase.co/embed.min.js";
  script.id = CHATBASE_BOT_ID;
  script.setAttribute("domain", "www.chatbase.co");
  document.body.appendChild(script);
}
