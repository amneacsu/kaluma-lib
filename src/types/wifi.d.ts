declare module 'wifi' {
  type WiFiConnectCallback = (
    err: Error | null,
    connectInfo: {
      ssid: string
      password: string
      security: null
    },
  ) => void;

  class WiFi {
    connect(
      connectInfo: {
        ssid: string;
        password: string;
      },
      callback: WiFiConnectCallback,
    ): void;

    connect(
      callback: WiFiConnectCallback,
    ): void;

    disconnect(callback: () => void): void;

    on(event: 'connected' | 'disconnected', callback: () => void): void;

    reset(callback: () => void): void;

    scan(callback: (
      err: Error,
      scanResults: unknown,
    ) => void): void;

    getConnection(callback: (
      error: Error | null,
      connectInfo: {ssid: string; bssid: string}
    ) => void): void;
  }
}
