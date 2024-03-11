import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'

import { useAuthStore } from '@/stores'

enum StatusCode {
  Unauthorized = 401,
  Forbidden = 403,
  TooManyRequests = 429,
  InternalServerError = 500,
}

// TODO: Need separate inject function
const headers: Readonly<Record<string, string | boolean>> = {
  Accept: 'application/json',
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Credentials': true,
  'X-Requested-With': 'XMLHttpRequest',
}

const baseConfig: AxiosRequestConfig = {
  baseURL: 'https://api.example.com', // FIXME: Use real api host
  headers,
}

// FIXME: Change according to real api
const injectToken = (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
  try {
    const { authInfo } = useAuthStore()
    const isLoggedIn = !!authInfo?.token
    const isApiUrl = config.url?.startsWith('https://api.example.com') // FIXME: Use real api host

    if (isLoggedIn && isApiUrl) {
      config.headers.Authorization = `Bearer ${authInfo.token}`
    }

    return config
  } catch (error) {
    throw new Error(error as string)
  }
}

class Request {
  private instance: AxiosInstance | null = null

  private get http(): AxiosInstance {
    return this.instance != null ? this.instance : this.initHttp(baseConfig)
  }

  constructor(config: AxiosRequestConfig) {
    this.initHttp(config)
  }

  initHttp(config: AxiosRequestConfig) {
    const http = axios.create(config)

    http.interceptors.request.use(this.requestInterceptor)
    http.interceptors.response.use(this.responseInterceptor, this.responseErrorHandler)

    this.instance = http

    return http
  }

  requestInterceptor(config: InternalAxiosRequestConfig): InternalAxiosRequestConfig {
    config = injectToken(config)

    return config
  }

  responseInterceptor(response: AxiosResponse): AxiosResponse {
    // TODO: Do something
    return response
  }

  /**
   * Handle global app errors, we can handle generic app errors depending on
   * the status code.
   */
  responseErrorHandler(error: AxiosError): Promise<AxiosError> {
    const { response } = error
    const { logout } = useAuthStore()

    switch (response?.status) {
      case StatusCode.InternalServerError: {
        // Handle InternalServerError
        break
      }
      case StatusCode.Forbidden: {
        logout() // TODO: Check doc for real handling mechanism
        break
      }
      case StatusCode.Unauthorized: {
        logout() // TODO: Check doc for real handling mechanism
        break
      }
      case StatusCode.TooManyRequests: {
        // Handle TooManyRequests
        break
      }
    }

    return Promise.reject(error)
  }

  request<T = any, R = AxiosResponse<T>>(config: AxiosRequestConfig): Promise<R> {
    return this.http.request(config)
  }

  get<T = any, R = AxiosResponse<T>>(url: string, config?: AxiosRequestConfig): Promise<R> {
    return this.http.get<T, R>(url, config)
  }

  post<T = any, R = AxiosResponse<T>>(
    url: string,
    data?: T,
    config?: AxiosRequestConfig,
  ): Promise<R> {
    return this.http.post<T, R>(url, data, config)
  }

  put<T = any, R = AxiosResponse<T>>(
    url: string,
    data?: T,
    config?: AxiosRequestConfig,
  ): Promise<R> {
    return this.http.put<T, R>(url, data, config)
  }

  delete<T = any, R = AxiosResponse<T>>(url: string, config?: AxiosRequestConfig): Promise<R> {
    return this.http.delete<T, R>(url, config)
  }
}

export const request = new Request(baseConfig)
