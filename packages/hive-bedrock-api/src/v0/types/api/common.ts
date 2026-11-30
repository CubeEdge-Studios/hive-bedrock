/** Error Types */
export type APIEmptyArray = [];

export type APIValidationError = {
  message: string;
  errors: {
    [key: string]: string[];
  };
};

export type APISearchValidationError = {
  error: string;
  messages: {
    partial: string[];
  };
};

export type APIError = {
  message: string;
};
