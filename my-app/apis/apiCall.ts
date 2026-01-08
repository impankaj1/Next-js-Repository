/* eslint-disable no-console */

import { AxiosHeaders, type AxiosRequestConfig } from 'axios';
import axiosInstance from './axiosInstance';

type Methodtype = 'post' | 'get' | 'put' | 'delete' | 'patch';

/**
 * Generates the headers for the API call.
 * @param isFormData - Whether the request payload is FormData.
 * @returns {Record<string, string>} The headers object.
 */
export const getHeaders = (isFormData = false) => {
  const token = localStorage.getItem('token');
  const headers: Record<string, string> = {
    accept: 'application/json',
  };

  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
};

/**
 * Enhanced FormData conversion with proper handling of complex objects
 */
const getFormData = (object: Record<string, any>): FormData => {
  const formData = new FormData();

  Object.entries(object).forEach(([key, value]) => {
    if (value === null || value === undefined) {
      return;
    }

    if (value instanceof File) {
      formData.append(key, value, value.name);
    } else if (Array.isArray(value)) {
      if (value.every((item) => typeof item === 'string')) {
        formData.append(key, JSON.stringify(value));
      } else {
        value.forEach((item, index) => {
          if (item instanceof File) {
            formData.append(key, item, item.name);
          } else if (typeof item === 'object' && item !== null) {
            formData.append(`${key}[${index}]`, JSON.stringify(item));
          } else {
            formData.append(`${key}[${index}]`, String(item));
          }
        });
      }
    } else if (typeof value === 'object') {
      formData.append(key, JSON.stringify(value));
    } else {
      formData.append(key, String(value));
    }
  });

  return formData;
};

/**
 * Enhanced API call function with better error handling and logging
 */
const APICall = async <T,>(
  method: Methodtype,
  url: string,
  payload: any = {},
  isFormData = false
): Promise<T> => {
  const startTime = Date.now();

  try {
    // 1. Prepare Headers
    // We use the exported getHeaders so logic is not duplicated.
    // Wrap in AxiosHeaders if we want to log or manipulate further, though plain object is fine for config.
    const headersPlain = getHeaders(isFormData);
    const headers = new AxiosHeaders(headersPlain);

    // 2. Prepare Data
    let requestData = payload;
    if (isFormData && !(payload instanceof FormData)) {
      requestData = getFormData(payload);
      console.log('📦 Converted to FormData');
    }

    // 3. Log Details
    console.groupCollapsed(`🌐 API Call: ${method.toUpperCase()} ${url}`);
    console.log('Headers:', headersPlain);
    if (requestData instanceof FormData) {
      console.log('FormData Contents:');
      requestData.forEach((value, key) => console.log(`  ${key}:`, value));
    } else {
      console.log('Payload:', requestData);
    }
    console.groupEnd();

    // 4. Create Config
    const config: AxiosRequestConfig = {
      method,
      url,
      headers,
      ...(method === 'get' ? { params: payload } : { data: requestData }),
    };

    // 5. Execute
    const response = await axiosInstance(config);
    const duration = Date.now() - startTime;

    console.log(`✅ Success (${duration}ms):`, response.data);
    return response.data;
  } catch (error: any) {
    const duration = Date.now() - startTime;
    const status = error.response?.status;
    const errorData = error.response?.data;

    console.group(
      `❌ API Error (${duration}ms) - Status: ${status || 'Unknown'}`
    );
    console.error('URL:', url);
    console.error('Message:', error.message);
    console.error('Response:', errorData);
    console.groupEnd();

    // Handle specific status codes
    if (status === 401) {
      console.warn('Authentication failed - clearing tokens.');
      localStorage.removeItem('token');
      localStorage.removeItem('accessToken');
      sessionStorage.removeItem('accessToken');
      // Potential redirect logic here if needed
    } else if (status === 403) {
      console.warn('Access forbidden.');
    }

    // Throw a clean error message
    const errorMessage =
      errorData?.message ||
      errorData?.error ||
      error.message ||
      'Something went wrong with the API call.';

    throw new Error(errorMessage);
  }
};

export default APICall;
