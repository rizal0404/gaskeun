export type GaskeunMessage = PingMessage | SidebarReadyMessage;

export interface PingMessage {
  type: "GASKEUN_PING";
  source: "content" | "sidebar";
}

export interface SidebarReadyMessage {
  type: "GASKEUN_SIDEBAR_READY";
  source: "content";
}

export interface GaskeunMessageResponse {
  ok: boolean;
  message?: string;
}

