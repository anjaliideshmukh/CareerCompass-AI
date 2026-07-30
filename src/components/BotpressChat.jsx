import { useEffect } from "react";

function BotpressChat() {
  useEffect(() => {
    const injectScript = document.createElement("script");
    injectScript.src = "https://cdn.botpress.cloud/webchat/v5.0/inject.js";

    injectScript.onload = () => {
      const botScript = document.createElement("script");
      botScript.src =
        "https://files.bpcontent.cloud/2026/07/30/18/20260730185130-GJPGSDHF.js";
      botScript.defer = true;

      document.body.appendChild(botScript);
    };

    document.body.appendChild(injectScript);

    return () => {
      document.querySelectorAll(
        'script[src*="botpress.cloud"], script[src*="bpcontent.cloud"]'
      ).forEach((script) => script.remove());
    };
  }, []);

  return null;
}

export default BotpressChat;