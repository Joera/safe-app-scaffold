export abstract class BaseComponent extends HTMLElement {
  protected loading = false;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  protected abstract render(): void;

  protected setLoading(loading: boolean) {
    this.loading = loading;
    this.render();
  }

  protected async showNotification(message: string, type: 'success' | 'error' | 'info' = 'info') {
    const { NotificationManager } = await import('@/utils');
    NotificationManager.show(message, type);
  }

  protected getBaseStyles(): string {
    return `
      :host {
        display: block;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      }
      
      .loading {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 200px;
        flex-direction: column;
        gap: 1rem;
      }
      
      .spinner {
        width: 2rem;
        height: 2rem;
        border: 2px solid #e5e7eb;
        border-top: 2px solid #3b82f6;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }
      
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      
      .button {
        background: #3b82f6;
        color: white;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 0.5rem;
        cursor: pointer;
        font-size: 1rem;
        font-weight: 500;
        transition: all 0.2s;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
      }
      
      .button:hover {
        background: #2563eb;
        transform: translateY(-1px);
      }
      
      .button:disabled {
        background: #9ca3af;
        cursor: not-allowed;
        transform: none;
      }
      
      .input {
        padding: 0.75rem;
        border: 1px solid #d1d5db;
        border-radius: 0.5rem;
        font-size: 1rem;
        transition: border-color 0.2s, box-shadow 0.2s;
      }
      
      .input:focus {
        outline: none;
        border-color: #3b82f6;
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
      }
      
      .card {
        background: white;
        border-radius: 0.75rem;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        padding: 1.5rem;
        margin-bottom: 1.5rem;
      }
    `;
  }
}