declare module 'net' {
  class Socket {
    localAddress: string;
    localPort: number;
    remoteAddress: string;
    remotePort: number;

    connect(
      options: {host: string; port: number},
      connectListener: () => void
    ): void;

    destroy(): void;

    on(event: 'connect' | 'close' | 'end' | 'drain' | 'finish', listener: () => void): void;
    on(event: 'data', listener: (data: Uint8Array) => void): void;
    on(event: 'error', listener: (error: Error) => void): void;

    write(data: Uint8Array | string, callback?: () => void): boolean;
  }
}
