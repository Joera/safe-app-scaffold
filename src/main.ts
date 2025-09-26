import SafeAppsSDK from '@safe-global/safe-apps-sdk';
import { ethers } from 'ethers';
import '@/components/my-safe-app';

// console.log(`Safe App Scaffold v${__APP_VERSION__} - Built on ${__BUILD_DATE__}`);

// Make SDK available globally
globalThis.SafeAppsSDK = SafeAppsSDK;
window.ethers = ethers;

// Initialize the app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}

function initializeApp() {
  console.log('Initializing Safe App...');
  
  const loadingDiv = document.getElementById('loading');
  if (loadingDiv) {
    loadingDiv.outerHTML = '<my-safe-app></my-safe-app>';
  } else {
    document.body.innerHTML += '<my-safe-app></my-safe-app>';
  }
  
  setupErrorHandling();
  console.log('Safe App initialized');
}

function setupErrorHandling() {
  window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    showErrorNotification('An unexpected error occurred. Please refresh and try again.');
  });
  
  window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    showErrorNotification('A network error occurred. Please check your connection and try again.');
  });
}

function showErrorNotification(message: string) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #ef4444;
    color: white;
    padding: 16px 24px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 10000;
    max-width: 400px;
    font-family: inherit;
    font-size: 14px;
    font-weight: 500;
  `;
  
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    if (document.body.contains(notification)) {
      document.body.removeChild(notification);
    }
  }, 5000);
}

export { initializeApp };