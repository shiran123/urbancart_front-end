import axios, { AxiosRequestConfig } from 'axios';
import keycloak from './keycloak';

const BASE_URL = process.env.REACT_APP_API_BASE_URL;

type requestProps = {
  method: AxiosRequestConfig['method'];
  data: object;
  action: string;
  additionalHeaders?: AxiosRequestConfig['headers'];
  params?: object;
  url?: string;
  responseType?: AxiosRequestConfig['responseType'];
};
export const request = async ({
  action,
  data,
  method,
  additionalHeaders,
  params,
  url,
  responseType,
}: requestProps) => {
  const token = keycloak.token || '';
  const headers = {
    'Content-Type': 'application/json',
    Authorization: token ? `Bearer ${token}` : '',
    ...additionalHeaders,
  };
  const customUrl = `${BASE_URL}/${action}`;
  const axiosConfig: AxiosRequestConfig = {
    data,
    params,
    headers,
    timeout: 500000,
    method: method || 'post',
    url: url || customUrl,
    responseType,
  };
  try {
    await keycloak.updateToken(30);
  } catch (e) {
    console.error('Token refresh failed before request');
  }
  const originalRequest = (newAccessToken?: string | null) => {
    let newAxiosConfig: AxiosRequestConfig = axiosConfig;
    if (newAccessToken) {
      newAxiosConfig = {
        data: axiosConfig.data,
        params: axiosConfig.params,
        headers: {
          ...axiosConfig.headers,
          Authorization: `Bearer ${newAccessToken}`,
        },
        timeout: axiosConfig.timeout,
        method: axiosConfig.method,
        url: axiosConfig.url,
        responseType: axiosConfig.responseType,
      };
    }
    return axios(newAxiosConfig);
  };
  try {
    const response = await axios(axiosConfig);
    // console.log('response(Token) --> ', token);
    return responseType === 'blob' ? response : response.data;
  } catch (error) {
    return handleAxiosError(error, originalRequest, token, responseType);
  }
};

const handleAxiosError = async (
  error: any,
  originalRequest: (nak?: string) => Promise<any>,
  token: string | null,
  responseType: AxiosRequestConfig['responseType']
) => {
  const status = error.response?.status;

  if (error.response?.data?.redirect) {
    window.location.href = error.response.data.redirect;
    return;
  }

  if (status === 401 || status === 403) {
    if (error.config?._retry) {
      throw error;
    }
    error.config._retry = true;
    try {
      await keycloak.updateToken(30);
      const response = await originalRequest(keycloak.token);
      return responseType === 'blob' ? response : response.data;
    } catch (refreshError) {
      // console.log('handleAxiosError_catch(Token) --> ', keycloak.token);
      if (!keycloak.authenticated) {
        console.log('authenticated ==> ', keycloak.authenticated);
      }
      keycloak.logout();
      throw refreshError;
    }
  }

  throw error;
};
