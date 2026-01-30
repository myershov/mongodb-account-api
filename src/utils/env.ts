export const getEnv = (key: string, defaultValue: string) => {
    return process.env[key] ?? defaultValue;
}

export const getEnvOptional = (key: string) => {
    return process.env[key];
}

export const getEnvRequired = (key: string) => {
    const value = getEnvOptional(key);
    if (!value) {
        throw new Error(`Environment variable ${key} is required`);
    }
    return value;
}