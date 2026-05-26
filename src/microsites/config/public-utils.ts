const normalizeBase = (baseUrl: string): string => {
  if (!baseUrl || baseUrl === '/') return '';
  return baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
};

export function toPublicConfig<T>(config: T, newPrefix: string, oldPrefix: string): T {
  const baseUrl = normalizeBase(import.meta.env.BASE_URL ?? '/');
  const resolvedOld = `${baseUrl}${oldPrefix}`;

  if (typeof config === 'string') {
    return config.split(resolvedOld).join(newPrefix).split(oldPrefix).join(newPrefix) as T;
  }

  if (Array.isArray(config)) {
    return config.map((item) => toPublicConfig(item, newPrefix, oldPrefix)) as T;
  }

  if (config && typeof config === 'object') {
    return Object.fromEntries(
      Object.entries(config).map(([k, v]) => [k, toPublicConfig(v, newPrefix, oldPrefix)])
    ) as T;
  }

  return config;
}
