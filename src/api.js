const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';

const unavailableMessage =
  'Service is unavailable. Start FastAPI and ensure MySQL is configured and running.';

export const postApiJson = async (endpoint, payload) => {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('Cannot reach the API service. Check that FastAPI is running.', {
        cause: error,
      });
    }
    throw error;
  }

  const responseText = await response.text();
  let responseData = {};

  if (responseText) {
    try {
      responseData = JSON.parse(responseText);
    } catch {
      if (response.status >= 500) {
        throw new Error(unavailableMessage);
      }
      throw new Error('The API returned an invalid response. Please try again later.');
    }
  } else if (response.ok) {
    throw new Error('The API returned an empty response. Please try again later.');
  }

  if (!response.ok) {
    if ([502, 503, 504].includes(response.status)) {
      throw new Error(unavailableMessage);
    }

    const detail = responseData.detail;
    const message = Array.isArray(detail)
      ? detail.map((issue) => issue.msg).join(' ')
      : detail || 'Unable to complete your request.';
    throw new Error(message);
  }

  return responseData;
};
