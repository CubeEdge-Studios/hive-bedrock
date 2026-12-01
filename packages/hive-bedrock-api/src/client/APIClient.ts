import type { APIClientOptions, APIRequestOptions, APIResponse } from "./types.js";

export class APIClient {
  private baseUrl: string;
  private defaultTimeout: number;
  private headers: HeadersInit;

  constructor(options: APIClientOptions) {
    this.baseUrl = options.baseUrl ?? "https://api.playhive.com";
    this.defaultTimeout = options.defaultTimeout ?? 5_000;
    this.headers = options.headers ?? {};
  }

  async request(endpoint: string, options: APIRequestOptions): Promise<APIResponse> {
    const url = new URL(endpoint, this.baseUrl);

    const controller = new AbortController();
    const requestStart = performance.now();

    const timeout = setTimeout(() => controller.abort(), options.timeout ?? this.defaultTimeout);

    const headers = new Headers(this.headers);
    new Headers(options.requestInit?.headers).forEach((value, key) => {
      headers.set(key, value);
    });
    new Headers(options.headers).forEach((value, key) => {
      headers.set(key, value);
    });

    const signal = options.requestInit?.signal
      ? AbortSignal.any([options.requestInit.signal, controller.signal])
      : controller.signal;

    try {
      const response = await fetch(url, {
        ...options.requestInit,
        headers,
        signal,
      });

      const contentType = response.headers.get("Content-Type") ?? "";
      const isJSON = contentType.includes("application/json") || contentType.includes("+json");
      const data: unknown = isJSON ? await response.json() : null;

      return {
        status: response.status,
        duration: Math.ceil(performance.now() - requestStart),
        headers: new Headers(response.headers),
        data,
      };
    } finally {
      clearTimeout(timeout);
    }
  }
}
