import type { AppsScriptContextSnapshot } from "../context/types";

export type GaskeunMessage = PingMessage | SidebarReadyMessage | ProxyFetchMessage | ReadContextMessage;

export interface PingMessage {
  type: "GASKEUN_PING";
  source: "content" | "sidebar";
}

export interface SidebarReadyMessage {
  type: "GASKEUN_SIDEBAR_READY";
  source: "content";
}

export interface ProxyFetchMessage {
  type: "GASKEUN_PROXY_FETCH";
  source: "sidebar";
  payload: {
    url: string;
    method: string;
    headers: Record<string, string>;
    body?: string;
  };
}

export interface ReadContextMessage {
  type: "GASKEUN_READ_CONTEXT";
  source: "sidebar";
}

export interface GaskeunMessageResponse {
  ok: boolean;
  message?: string;
  status?: number;
  body?: string;
  context?: AppsScriptContextSnapshot;
}
