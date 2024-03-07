import { useAuthStore } from '@/stores'

export const fetchWrapper = {
  get: request('GET'),
  post: request('POST'),
  put: request('PUT'),
  delete: request('DELETE'),
}

// TODO: Use axios pattern
const request = (method) => {
  return (url, body) => {
    const requestOptions = {
      method,
      headers: authHeader(url),
    }

    if (body) {
      requestOptions.headers['Content-Type'] = 'application/json'
      requestOptions.body = JSON.stringify(body)
    }

    return fetch(url, requestOptions).then(handleResponse)
  }
}

const authHeader = (url) => {
  const { user } = useAuthStore()
  const isLogin = !!user?.token
  const isApiUrl = url.startsWith('https://168.com') // FIXME: placeholder

  if (isLogin && isApiUrl) {
    return { Authorization: `Bearer ${user.token}` }
  } else {
    return {}
  }
}

const handleResponse = async (response) => {
  const isJson = response.headers?.get('content-type')?.includes('application/json')
  const data = isJson ? await response.json() : null

  // Check for error response
  if (!response.ok) {
    const { user, logout } = useAuthStore()
    if ([401, 403].includes(response.status) && user) {
      // Auto logout if 401 Unauthorized or 403 Forbidden response returned from api
      logout()
    }

    // FIXME: Update according to real api format
    // Get error message from body or default to response status
    const error = (data && data.message) || response.status
    return Promise.reject(error)
  }

  return data
}
