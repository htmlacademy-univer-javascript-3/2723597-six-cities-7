import type { IAuthData } from '../types/auth';
import { createAPI } from '../../services/api';

const api = createAPI();

export const authApi = {
  getAuthStatus: () =>
    api.get<IAuthData>('/login').then((response) => response.data),
};

export default api;
