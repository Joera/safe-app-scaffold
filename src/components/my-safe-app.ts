import { BaseComponent } from './base-component';
import { SafeIntegration } from '@/lib/safe-integration';
import type { SafeInfo } from '@/types';

export class MySafeApp extends BaseComponent {
  private safeIntegration: SafeIntegration;
  private safeInfo: SafeInfo | null = null;

  constructor() {
    super();
    this.safeIntegration = new SafeIntegration();
  }

  async connectedCallback() {
    console.log('MySafeApp connected');
    this.setLoading(true);
    
    try {
      this.safeInfo = await this.safeIntegration.initialize();
    } catch (error) {
      console.error('Failed to initialize app:', error);
      this.showNotification('Failed to initialize app', 'error');
    }
    
    this.setLoading(false);
  }

  protected render() {
    if (!this.shadowRoot) return;

    const status = this.safeIntegration.getConnectionStatus();

    const safeAddress = this.safeInfo?.safeAddress || 'Not connected';
  
  

    this.shadowRoot.innerHTML = `
      <style>
        ${this.getBaseStyles()}
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1.5rem;
        }
        
        .header {
          text-align: center;
          margin-bottom: 2rem;
        }
        
        .title {
          font-size: 2rem;
          font-weight: 700;
          color: #111827;
          margin: 0 0 0.5rem 0;
        }
        
        .subtitle {
          color: #6b7280;
          font-size: 1.125rem;
        }
        
        .status {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border-radius: 9999px;
          font-size: 0.875rem;
          font-weight: 500;
          margin-top: 1rem;
          background: ${status.connected ? '#dcfce7' : '#fef3c7'};
          color: ${status.connected ? '#166534' : '#92400e'};
        }
        
        .safe-info {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
          margin-top: 2rem;
        }
        
        .info-item {
          background: #f9fafb;
          padding: 1rem;
          border-radius: 0.5rem;
        }
        
        .info-label {
          font-weight: 500;
          color: #374151;
          font-size: 0.875rem;
          margin-bottom: 0.25rem;
        }
        
        .info-value {
          font-family: monospace;
          background: white;
          padding: 0.5rem;
          border-radius: 0.25rem;
          word-break: break-all;
          font-size: 0.875rem;
          border: 1px solid #e5e7eb;
        }
        
        .actions {
          margin-top: 2rem;
          text-align: center;
        }
      </style>
      
      ${this.loading ? `
        <div class="loading">
          <div class="spinner"></div>
          <p>Loading Safe App...</p>
        </div>
      ` : `
        <div class="container">
          <div class="header">
            <h1 class="title">🛡️ My Safe App</h1>
            <p class="subtitle">A scaffold for building Safe Apps with Vite + TypeScript + Web Components</p>
            <div class="status">
              ${status.connected ? '🟢' : '🟡'} ${status.message}
            </div>
          </div>

          <div class="info-value">${safeAddress}</div>
          
          <div class="card">
            <h2>Safe Information</h2>
            <div class="safe-info">
              <div class="info-item">
                <div class="info-label">Safe Address</div>
                <div class="info-value">${status.safeAddress || 'Not connected'}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Chain ID</div>
                <div class="info-value">${status.chainId || 'Unknown'}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Network</div>
                <div class="info-value">${status.network || 'Unknown'}</div>
              </div>
            </div>
          </div>
          
          <div class="card">
            <h2>Your App Content</h2>
            <p>Start building your Safe App by modifying the <code>MySafeApp</code> component.</p>
            
            <div class="actions">
              <button class="button" onclick="this.dispatchEvent(new CustomEvent('test-action', {bubbles: true}))">
                Test Action
              </button>
            </div>
          </div>
        </div>
      `}
    `;

    this.attachEventListeners();
  }

  private attachEventListeners() {
    this.addEventListener('test-action', () => {
      this.showNotification('Test action triggered!', 'success');
    });
  }
}

// Register the custom element
customElements.define('my-safe-app', MySafeApp);