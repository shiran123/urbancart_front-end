import axios, { AxiosInstance, AxiosResponse } from 'axios';
import qs from 'qs';

export interface KeycloakConfig {
  realm: string;
  clientId: string;
  clientSecret?: string;
  authServerUrl: string;
}

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  refresh_expires_in: number;
  token_type: string;
  scope: string;
}

export interface UserInfo {
  sub: string;
  email_verified: boolean;
  preferred_username: string;
  email?: string;
  given_name?: string;
  family_name?: string;
  name?: string;
  roles?: string[];
}

export interface RegisterUserData {
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  password: string;
  attributes?: Record<string, string | string[]>;
  groups?: string[];
  roles?: string[];
}

export interface RegistrationResponse {
  id: string;
  username: string;
  email: string;
  enabled: boolean;
}

export class KeycloakService {
  private config: KeycloakConfig;
  private axiosInstance: AxiosInstance;
  private token: string | null = null;
  private refreshToken: string | null = null;
  private tokenExpiry: Date | null = null;

  constructor(config: KeycloakConfig) {
    this.config = config;
    this.axiosInstance = axios.create({
      baseURL: `${config.authServerUrl}/realms/${config.realm}`,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    // Load tokens from localStorage on initialization
    this.loadTokens();
  }

  private loadTokens(): void {
    const token = localStorage.getItem('keycloak_token');
    const refreshToken = localStorage.getItem('keycloak_refresh_token');
    const expiry = localStorage.getItem('keycloak_token_expiry');

    if (token && expiry) {
      this.token = token;
      this.refreshToken = refreshToken;
      this.tokenExpiry = new Date(expiry);
    }
  }

  private saveTokens(
    token: string,
    refreshToken: string,
    expiresIn: number
  ): void {
    const expiryDate = new Date();
    expiryDate.setSeconds(expiryDate.getSeconds() + expiresIn - 60); // Subtract 60 seconds for safety

    this.token = token;
    this.refreshToken = refreshToken;
    this.tokenExpiry = expiryDate;

    localStorage.setItem('keycloak_token', token);
    localStorage.setItem('keycloak_refresh_token', refreshToken);
    localStorage.setItem('keycloak_token_expiry', expiryDate.toISOString());
  }

  private clearTokens(): void {
    this.token = null;
    this.refreshToken = null;
    this.tokenExpiry = null;

    localStorage.removeItem('keycloak_token');
    localStorage.removeItem('keycloak_refresh_token');
    localStorage.removeItem('keycloak_token_expiry');
  }

  async login(username: string, password: string): Promise<TokenResponse> {
    const data = qs.stringify({
      client_id: this.config.clientId,
      client_secret: this.config.clientSecret,
      grant_type: 'password',
      username,
      password,
      scope: 'openid profile email',
    });

    try {
      const response: AxiosResponse<TokenResponse> =
        await this.axiosInstance.post('/protocol/openid-connect/token', data);

      this.saveTokens(
        response.data.access_token,
        response.data.refresh_token,
        response.data.expires_in
      );

      return response.data;
    } catch (error) {
      this.clearTokens();
      throw error;
    }
  }

  async refreshAccessToken(): Promise<TokenResponse> {
    if (!this.refreshToken) {
      throw new Error('No refresh token available');
    }

    const data = qs.stringify({
      client_id: this.config.clientId,
      client_secret: this.config.clientSecret,
      grant_type: 'refresh_token',
      refresh_token: this.refreshToken,
    });

    try {
      const response: AxiosResponse<TokenResponse> =
        await this.axiosInstance.post('/protocol/openid-connect/token', data);

      this.saveTokens(
        response.data.access_token,
        response.data.refresh_token,
        response.data.expires_in
      );

      return response.data;
    } catch (error) {
      this.clearTokens();
      throw error;
    }
  }

  async getUserInfo(): Promise<UserInfo> {
    if (!this.token) {
      throw new Error('No token available');
    }

    const response: AxiosResponse<UserInfo> = await axios.get(
      `${this.config.authServerUrl}/realms/${this.config.realm}/protocol/openid-connect/userinfo`,
      {
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      }
    );

    return response.data;
  }

  async logout(): Promise<void> {
    if (!this.refreshToken) {
      this.clearTokens();
      return;
    }

    const data = qs.stringify({
      client_id: this.config.clientId,
      client_secret: this.config.clientSecret,
      refresh_token: this.refreshToken,
    });

    try {
      await this.axiosInstance.post('/protocol/openid-connect/logout', data);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.clearTokens();
    }
  }

  isTokenValid(): boolean {
    if (!this.token || !this.tokenExpiry) {
      return false;
    }
    return new Date() < this.tokenExpiry;
  }

  async getValidToken(): Promise<string> {
    if (!this.isTokenValid() && this.refreshToken) {
      await this.refreshAccessToken();
    }

    if (!this.token) {
      throw new Error('No valid token available');
    }

    return this.token;
  }

  getToken(): string | null {
    return this.token;
  }

  isAuthenticated(): boolean {
    return this.isTokenValid();
  }

  async registerUser(
    userData: RegisterUserData
  ): Promise<RegistrationResponse> {
    const adminToken = await this.getAdminToken();

    const userPayload = {
      username: userData.username,
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      enabled: true,
      emailVerified: false,
      credentials: [
        {
          type: 'password',
          value: userData.password,
          temporary: false,
        },
      ],
      attributes: userData.attributes || {},
      groups: userData.groups || [],
      realmRoles: userData.roles || [],
    };

    try {
      const response: AxiosResponse<RegistrationResponse> = await axios.post(
        `${this.config.authServerUrl}/admin/realms/${this.config.realm}/users`,
        userPayload,
        {
          headers: {
            Authorization: `Bearer ${adminToken}`,
            'Content-Type': 'application/json',
          },
        }
      );

      // Get the created user ID from location header
      const userId = response.headers.location?.split('/').pop();

      // If groups are specified, add user to groups
      if (userData.groups && userData.groups.length > 0) {
        await this.addUserToGroups(userId!, userData.groups, adminToken);
      }

      // Send verification email (optional)
      await this.sendVerificationEmail(userId!, adminToken);

      return {
        id: userId!,
        username: userData.username,
        email: userData.email,
        enabled: true,
      };
    } catch (error) {
      throw this.handleRegistrationError(error);
    }
  }

  /**
   * Alternative: Register using client credentials (no admin token needed)
   * Requires client to have proper permissions
   */
  async registerUserViaClient(
    userData: RegisterUserData
  ): Promise<RegistrationResponse> {
    const token = await this.getValidToken();

    const userPayload = {
      username: userData.username,
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      enabled: true,
      credentials: [
        {
          type: 'password',
          value: userData.password,
          temporary: false,
        },
      ],
    };

    const response: AxiosResponse<RegistrationResponse> = await axios.post(
      `${this.config.authServerUrl}/realms/${this.config.realm}/users`,
      userPayload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data;
  }

  /**
   * Self-registration endpoint (if enabled in Keycloak)
   */
  async selfRegister(userData: RegisterUserData): Promise<void> {
    const data = qs.stringify({
      client_id: this.config.clientId,
      username: userData.username,
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      password: userData.password,
      'password-confirm': userData.password,
    });

    await this.axiosInstance.post(
      '/protocol/openid-connect/registrations',
      data
    );
  }

  private async getAdminToken(): Promise<string> {
    const data = qs.stringify({
      client_id: 'admin-cli',
      username: process.env.REACT_APP_KEYCLOAK_ADMIN_USERNAME || 'admin',
      password: process.env.REACT_APP_KEYCLOAK_ADMIN_PASSWORD || 'admin',
      grant_type: 'password',
    });

    const response: AxiosResponse<{ access_token: string }> = await axios.post(
      `${this.config.authServerUrl}/realms/${this.config.realm}/protocol/openid-connect/token`,
      data,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    );

    return response.data.access_token;
  }

  private async addUserToGroups(
    userId: string,
    groupIds: string[],
    adminToken: string
  ): Promise<void> {
    for (const groupId of groupIds) {
      await axios.put(
        `${this.config.authServerUrl}/admin/realms/${this.config.realm}/users/${userId}/groups/${groupId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${adminToken}`,
          },
        }
      );
    }
  }

  private async sendVerificationEmail(
    userId: string,
    adminToken: string
  ): Promise<void> {
    await axios.put(
      `${this.config.authServerUrl}/admin/realms/${this.config.realm}/users/${userId}/send-verify-email`,
      {},
      {
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
        params: {
          client_id: this.config.clientId,
          redirect_uri: `${window.location.origin}/email-verified`,
        },
      }
    );
  }

  private handleRegistrationError(error: any): Error {
    if (error.response?.data?.errorMessage) {
      return new Error(error.response.data.errorMessage);
    }
    return error;
  }

  /**
   * Check if username/email exists
   */
  async checkUserExists(
    identifier: string,
    type: 'username' | 'email' = 'email'
  ): Promise<boolean> {
    const adminToken = await this.getAdminToken();

    const params: any = {
      [type === 'email' ? 'email' : 'username']: identifier,
      exact: true,
    };

    try {
      const response = await axios.get(
        `${this.config.authServerUrl}/admin/realms/${this.config.realm}/users`,
        {
          headers: {
            Authorization: `Bearer ${adminToken}`,
          },
          params,
        }
      );

      return response.data.length > 0;
    } catch (error) {
      console.error('Error checking user existence:', error);
      return false;
    }
  }

  /**
   * Verify email token
   */
  async verifyEmail(token: string): Promise<void> {
    await this.axiosInstance.get(
      '/protocol/openid-connect/registrations/confirm',
      {
        params: { token },
      }
    );
  }
}

// Export singleton instance
let instance: KeycloakService | null = null;

export const initializeKeycloak = (config: KeycloakConfig): KeycloakService => {
  if (!instance) {
    instance = new KeycloakService(config);
  }
  return instance;
};

export const getKeycloakInstance = (): KeycloakService => {
  if (!instance) {
    throw new Error('Keycloak not initialized. Call initializeKeycloak first.');
  }
  return instance;
};
