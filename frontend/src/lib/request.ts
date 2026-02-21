
import { getApiBase } from './api';

export async function apiRequest&lt;T&gt;(
  endpoint: string,
  options?: RequestInit
): Promise&lt;T&gt; {
  const url = `${getApiBase()}${endpoint}`;
  const res = await fetch(url, options);

  if (!res.ok) {
    let errorMessage = res.statusText;
    try {
      const errorData = await res.json();
      if (errorData?.error) {
        errorMessage = errorData.error;
      }
    } catch {
      // If we can't parse the error response, just use the status text
    }
    throw new Error(errorMessage);
  }

  return res.json();
}

