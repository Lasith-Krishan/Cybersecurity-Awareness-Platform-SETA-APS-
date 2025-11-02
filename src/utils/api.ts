// API utility for making requests to the backend
const API_BASE_URL = '/api'; // Use Next.js API routes as proxy
console.log('🔍 Using Next.js API routes as proxy to backend');

// Registration response from backend
interface RegisterResponse {
  message: string;
  token: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    employeeId: string;
    department: string;
    role: string;
  };
}

// Login response from backend
interface LoginResponse {
  message: string;
  token: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    fullName: string;
    employeeId: string;
    department: string;
    role: string;
    lastLogin: string;
  };
}

// Generic API request function
async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  try {
      // Fix URL construction to avoid double /api
      let url;
      if (endpoint.startsWith('http')) {
        url = endpoint;
      } else if (endpoint.startsWith('/api/')) {
        // If endpoint already has /api/, use it as-is
        url = endpoint;
      } else {
        // Otherwise prepend API_BASE_URL
        url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
      }
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    console.log('🚀 Making API request to:', url);
    console.log('📋 Config:', config);
    console.log('🌐 Full URL being called:', new URL(url, window.location.origin).href);

    const response = await fetch(url, config);
    
    console.log('📊 Response status:', response.status);
    console.log('📄 Response headers:', Object.fromEntries(response.headers.entries()));
    console.log('🔗 Response URL:', response.url);

    // First get the response text to see what we actually received
    const responseText = await response.text();
    console.log('📝 Raw response text:', responseText.substring(0, 200) + '...');
    
    // Try to parse as JSON
    let data;
    try {
      data = JSON.parse(responseText);
      console.log('✅ Parsed JSON data:', data);
    } catch (parseError) {
      console.error('❌ JSON parse error:', parseError);
      console.error('🔍 Response was HTML, not JSON. Full response:', responseText);
      throw new Error('Server returned HTML instead of JSON. Check if the API endpoint exists.');
    }

    if (!response.ok) {
      throw new Error(data.message || data.error || `HTTP ${response.status}: ${response.statusText}`);
    }

    return data;
  } catch (error) {
    console.error('API request failed:', error);
    console.error('Error details:', {
      message: error instanceof Error ? error.message : 'Unknown error',
      endpoint,
      options
    });
    
    // Re-throw the error instead of returning a success object
    throw error;
  }
}

// Auth API functions
export const authApi = {
  async register(userData: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    employeeId: string;
    department: string;
    role?: string;
  }): Promise<RegisterResponse> {
    return apiRequest<RegisterResponse>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  async login(credentials: { email: string; password: string }): Promise<LoginResponse> {
    return apiRequest<LoginResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  async logout() {
    return apiRequest('/api/auth/logout', {
      method: 'POST',
    });
  },

  async getProfile() {
    return apiRequest('/api/auth/profile');
  },
};

// Training API functions
export const trainingApi = {
  async getModules(params?: { page?: number; limit?: number; search?: string; category?: string }) {
    const queryString = params ? '?' + new URLSearchParams(params as any).toString() : '';
    return apiRequest(`/api/training${queryString}`);
  },

  async getModule(id: string) {
    return apiRequest(`/api/training/${id}`);
  },

  async createModule(moduleData: any) {
    return apiRequest('/api/training', {
      method: 'POST',
      body: JSON.stringify(moduleData),
    });
  },

  async updateModule(id: string, moduleData: any) {
    return apiRequest(`/api/training/${id}`, {
      method: 'PUT',
      body: JSON.stringify(moduleData),
    });
  },

  async deleteModule(id: string) {
    return apiRequest(`/api/training/${id}`, {
      method: 'DELETE',
    });
  },

  async enrollInModule(id: string) {
    return apiRequest(`/api/training/${id}/enroll`, {
      method: 'POST',
    });
  },

  async updateProgress(id: string, progress: number, completed?: boolean) {
    return apiRequest(`/api/training/${id}/progress`, {
      method: 'POST',
      body: JSON.stringify({ progress, completed }),
    });
  },

  async getUserProgress() {
    return apiRequest('/api/training/user/progress');
  },
};

// Policy API functions
export const policyApi = {
  async getPolicies(params?: { page?: number; limit?: number; search?: string }) {
    const queryString = params ? '?' + new URLSearchParams(params as any).toString() : '';
    return apiRequest(`/api/policies${queryString}`);
  },

  async getPolicy(id: string) {
    return apiRequest(`/api/policies/${id}`);
  },

  async createPolicy(policyData: any) {
    return apiRequest('/api/policies', {
      method: 'POST',
      body: JSON.stringify(policyData),
    });
  },

  async updatePolicy(id: string, policyData: any) {
    return apiRequest(`/api/policies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(policyData),
    });
  },

  async deletePolicy(id: string) {
    return apiRequest(`/api/policies/${id}`, {
      method: 'DELETE',
    });
  },

  async acknowledgePolicy(id: string) {
    return apiRequest(`/api/policies/${id}/acknowledge`, {
      method: 'POST',
    });
  },
};

// Generic utility functions
export const api = {
  request: apiRequest,
  setAuthToken: (token: string) => {
    localStorage.setItem('authToken', token);
  },
  removeAuthToken: () => {
    localStorage.removeItem('authToken');
  },
  getAuthToken: () => {
    return localStorage.getItem('authToken');
  },
};

export default api;