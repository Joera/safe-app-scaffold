export interface SafeInfo {
  safeAddress: string;
  chainId: number;
  network: string;
}

export interface SafeAppsSDK {
  safe: {
    getInfo(): Promise<SafeInfo>;
    getEnvironmentInfo(): Promise<any>;
  };
  txs: {
    send(params: { txs: Array<{ to: string; value: string; data: string }> }): Promise<any>;
  };
  eth: any;
}

// Base event interfaces for web components
export interface BaseComponentEvent extends CustomEvent {
  detail: Record<string, any>;
}