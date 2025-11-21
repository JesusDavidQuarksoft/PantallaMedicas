import { HttpClient } from './HttpClient';
import { API_CONFIG } from '../../config/api.config';

export const apiClient = new HttpClient(API_CONFIG.baseURL);

export class ApiService {
  protected http: HttpClient;

  constructor() {
    this.http = apiClient;
  }
}
