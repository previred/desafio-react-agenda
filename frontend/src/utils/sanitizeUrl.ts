export const isHttpUrl = (value?: string | null): boolean => {
  if (!value || typeof value !== 'string') return false;
  try {
    const url = new URL(value, window.location.origin);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (e) {
    return false;
  }
};

export const getSafeUrl = (value?: string | null, fallback?: string | undefined) => {
  return isHttpUrl(value) ? value : fallback;
};
