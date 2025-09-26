import type { SafeInfo, SafeAppsSDK } from '@/types';
// import { callWithTimeout } from '@/utils';

export class SafeIntegration {
  private safeSdk: SafeAppsSDK | null = null;
  private safeInfo: SafeInfo | null = null;

  async initialize(): Promise<SafeInfo> {
    try {
      console.log('Initializing Safe integration...');
      
      if (typeof globalThis.SafeAppsSDK === 'undefined') {
        throw new Error('SafeAppsSDK not available');
      }

      this.safeSdk = new globalThis.SafeAppsSDK();
      
      // Add timeout to prevent hanging
      this.safeInfo = await Promise.race([
        this.safeSdk!.safe.getInfo(),
        new Promise<never>((_, reject) => 
          setTimeout(() => reject(new Error('Safe initialization timeout')), 3000)
        )
      ]);
      
      console.log('Safe integration initialized:', this.safeInfo);
      return this.safeInfo;
    } catch (error) {
      console.error('Failed to initialize Safe integration:', error);
      // Fallback to mock data for development
      this.safeInfo = {
        safeAddress: '0x1234567890123456789012345678901234567890',
        chainId: 1,
        network: 'mainnet'
      };
      return this.safeInfo;
    }
  }

  async sendTransaction(to: string, value: string, data: string): Promise<void> {
    if (!this.safeSdk) {
      throw new Error('Safe SDK not initialized');
    }

    await this.safeSdk.txs.send({
      txs: [{ to, value, data }]
    });
  }

  getSafeInfo(): SafeInfo | null {
    return this.safeInfo;
  }

  isConnected(): boolean {
    return this.safeSdk !== null;
  }

  getConnectionStatus(): {
    connected: boolean;
    safeAddress: string;
    chainId: number;
    network: string;
    message: string;
  } {
    const connected = this.isConnected();
    const info = this.safeInfo;
    
    return {
      connected,
      safeAddress: info?.safeAddress || '',
      chainId: info?.chainId || 0,
      network: info?.network || '',
      message: connected ? 'Connected to Safe' : 'Running in development mode'
    };
  }
}