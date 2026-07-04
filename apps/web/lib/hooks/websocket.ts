import { useEffect, useState, useRef } from "react";

export const useWebSocket = (url: string) => {
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  // All incoming messages are routed through this ref.
  // Because refs update synchronously during render, callers can set
  // messageCallbackRef.current at render time — never missing a message
  // even if connection_ready arrives before React processes the state update.
  const messageCallbackRef = useRef<((event: MessageEvent) => void) | null>(
    null
  );

  useEffect(() => {
    if (!url || url.includes("undefined")) {
      setIsLoading(false);
      setIsError(false);
      setSocket(null);
      console.log("url is undefined or not ready");
      return;
    }

    setIsLoading(true);
    setIsError(false);
    setSocket(null);

    const ws = new WebSocket(url);

    // Set onmessage IMMEDIATELY — before setSocket() triggers React's render cycle.
    // This ensures NO messages are dropped during the async React state update.
    ws.onmessage = (event) => {
      messageCallbackRef.current?.(event);
    };

    ws.onopen = () => {
      setIsLoading(false);
      setIsError(false);
      setSocket(ws);
    };

    ws.onclose = (event) => {
      setSocket(null);
      if (!event.wasClean) {
        setIsError(true);
      }
      setIsLoading(false);
    };

    ws.onerror = () => {
      setIsError(true);
      setIsLoading(false);
      setSocket(null);
    };

    return () => {
      messageCallbackRef.current = null;
      if (
        ws.readyState === WebSocket.OPEN ||
        ws.readyState === WebSocket.CONNECTING
      ) {
        ws.close();
      }
    };
  }, [url]);

  return { socket, isLoading, isError, messageCallbackRef };
};
