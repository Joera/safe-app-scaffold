/// <reference types="vite/client" />

declare const __APP_VERSION__: string;
declare const __BUILD_DATE__: string;

declare global {
  interface Window {
    SafeAppsSDK: any;
    ethers: any;
  }
  
  var SafeAppsSDK: any;
}

export {};
