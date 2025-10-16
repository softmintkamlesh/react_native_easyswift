const BASE_URL = 'https://your-api.example.com/api';

export const apiClient = async (
  endpoint: string,
  method: string = 'GET',
  body?: any
) => {
  const token = 'YOUR_AUTH_TOKEN'; 

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };

  const options: RequestInit = {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, options);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API Error: ${errorText}`);
  }

  return response.json();
};
