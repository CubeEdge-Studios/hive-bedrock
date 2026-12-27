export type APIResponse = {
  status: number;
  duration: number;
  headers: Headers;
  data: unknown;
};

export type APIClientErrorCode =
  | "network_error"
  | "request_timeout"
  | "request_aborted"
  | "invalid_json_response"
  | "empty_response";

export class APIClientError extends Error {
  constructor(
    message: string,
    public readonly code: APIClientErrorCode,
    public readonly status?: number,
    public readonly duration = 0,
    public readonly headers = new Headers(),
  ) {
    super(message);
    this.name = "APIClientError";
  }
}
