/** Error Types */
export type RawEmptyArray = [];

export type RawValidationError = {
  message: string;
  errors: {
    [key: string]: string[];
  };
};

export type RawSearchValidationError = {
  error: string;
  messages: {
    partial: string[];
  };
};

export type RawError = {
  message: string;
};
