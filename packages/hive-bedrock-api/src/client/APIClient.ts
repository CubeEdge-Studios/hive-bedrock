import type { APIClientOptions, APIRequestOptions } from "./types/options.js";
import { APIClientError, type APIResponse } from "./types/response.js";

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
    const searchParams = new URLSearchParams(
      Object.fromEntries(
        Object.entries(options.searchParams ?? {})
          .filter(([_, value]) => value !== undefined)
          .map(([key, value]) => [key, String(value)]),
      ),
    );
    url.search = searchParams.toString();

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

    console.debug(url);

    const signal = options.requestInit?.signal
      ? AbortSignal.any([options.requestInit.signal, controller.signal])
      : controller.signal;

    try {
      let response: Response;
      try {
        response = await fetch(url, {
          ...options.requestInit,
          headers,
          signal,
        });
      } catch (error) {
        throw this.createRequestError(error, controller, options.requestInit?.signal, requestStart);
      }

      if (response.status === 204) {
        throw new APIClientError(
          "The server returned an empty response where data was expected.",
          "empty_response",
          response.status,
          Math.ceil(performance.now() - requestStart),
          new Headers(response.headers),
        );
      }

      const contentType = response.headers.get("Content-Type") ?? "";
      const isJSON = contentType.includes("application/json") || contentType.includes("+json");
      let data: unknown = null;
      if (isJSON) {
        try {
          data = await response.json();
        } catch (error) {
          throw this.createRequestError(
            error,
            controller,
            options.requestInit?.signal,
            requestStart,
            response,
          );
        }
      }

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

  private createRequestError(
    error: unknown,
    controller: AbortController,
    requestSignal: AbortSignal | null | undefined,
    requestStart: number,
    response?: Response,
  ): APIClientError {
    const duration = Math.ceil(performance.now() - requestStart);
    const status = response?.status;
    const headers = response ? new Headers(response.headers) : new Headers();

    if (controller.signal.aborted) {
      return new APIClientError(
        "The request timed out.",
        "request_timeout",
        status,
        duration,
        headers,
      );
    }

    if (requestSignal?.aborted) {
      return new APIClientError(
        "The request was aborted.",
        "request_aborted",
        status,
        duration,
        headers,
      );
    }

    if (response && error instanceof SyntaxError) {
      return new APIClientError(
        "The server returned an invalid JSON response.",
        "invalid_json_response",
        status,
        duration,
        headers,
      );
    }

    const message = response
      ? "The response body could not be read."
      : `The request failed before receiving a response.${error instanceof Error ? ` ${error.message}` : ""}`;
    return new APIClientError(message, "network_error", status, duration, headers);
  }
}
