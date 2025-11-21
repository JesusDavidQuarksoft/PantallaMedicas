interface RequestConfig {
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

export class HttpClient {
  private baseURL: string;
  private defaultHeaders: Record<string, string>;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
    };
  }

  private getAuthToken(): string | null {
    return localStorage.getItem('authToken');
  }

  private getHeaders(customHeaders?: Record<string, string>): Record<string, string> {
    const headers = { ...this.defaultHeaders, ...customHeaders };
    const token = this.getAuthToken();
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = `HTTP error! status: ${response.status}`;
      
      try {
        const errorData = JSON.parse(errorText);
        errorMessage = errorData.message || errorMessage;
      } catch {
        errorMessage = errorText || errorMessage;
      }
      
      throw new Error(errorMessage);
    }

    // Si es 204 No Content, retornar objeto vacío
    if (response.status === 204) {
      return {} as T;
    }

    return await response.json();
  }

  async get<T>(url: string, config?: RequestConfig): Promise<T> {
    const response = await fetch(`${this.baseURL}${url}`, {
      method: 'GET',
      headers: this.getHeaders(config?.headers),
      signal: config?.signal,
    });
    return this.handleResponse<T>(response);
  }

  async post<T>(url: string, data: unknown, config?: RequestConfig): Promise<T> {
    const response = await fetch(`${this.baseURL}${url}`, {
      method: 'POST',
      headers: this.getHeaders(config?.headers),
      body: JSON.stringify(data),
      signal: config?.signal,
    });
    return this.handleResponse<T>(response);
  }

  async put<T>(url: string, data: unknown, config?: RequestConfig): Promise<T> {
    const response = await fetch(`${this.baseURL}${url}`, {
      method: 'PUT',
      headers: this.getHeaders(config?.headers),
      body: JSON.stringify(data),
      signal: config?.signal,
    });
    return this.handleResponse<T>(response);
  }

  async delete<T>(url: string, config?: RequestConfig): Promise<T> {
    const response = await fetch(`${this.baseURL}${url}`, {
      method: 'DELETE',
      headers: this.getHeaders(config?.headers),
      signal: config?.signal,
    });
    return this.handleResponse<T>(response);
  }

  setAuthToken(token: string): void {
    localStorage.setItem('authToken', token);
  }

  clearAuthToken(): void {
    localStorage.removeItem('authToken');
  }
}
