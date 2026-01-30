/**
 * @name getEnv
 * @description Gets an environment variable with a default value if not set
 */
export const getEnv = (key: string, defaultValue: string) => {
  return process.env[key] ?? defaultValue;
};

/**
 * @name getEnvOptional
 * @description Gets an optional environment variable, returns undefined if not set
 */
export const getEnvOptional = (key: string) => {
  return process.env[key];
};

/**
 * @name getEnvRequired
 * @description Gets a required environment variable, throws an error if not set
 */
export const getEnvRequired = (key: string) => {
  const value = getEnvOptional(key);
  if (!value) {
    throw new Error(`Environment variable ${key} is required`);
  }
  return value;
};
