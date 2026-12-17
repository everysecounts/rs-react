class NetworkError extends Error {
  constructor() {
    super('Unable to connect to the weather service. Check your internet connection.');
    this.name = 'NetworkError';
  }
}

async function fetchWithNetworkError(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<Response> {
  try {
    return await fetch(input, init);
  } catch (error: unknown) {
    if (error instanceof TypeError) {
      throw new NetworkError();
    }

    throw error;
  }
}

export { NetworkError, fetchWithNetworkError };
