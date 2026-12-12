function safeOrigin(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  try {
    return new URL(rawUrl).origin;
  } catch {
    return null;
  }
}

export function buildContentSecurityPolicy({
  nonce,
  isDev,
  isHttps,
  isLocalhost,
}: {
  nonce: string;
  isDev: boolean;
  isHttps: boolean;
  isLocalhost: boolean;
}): string {
  const apiOrigin = safeOrigin(process.env.NEXT_PUBLIC_API_URL);
  const supabaseOrigin = safeOrigin(process.env.NEXT_PUBLIC_SUPABASE_URL);

  const scriptSources = ["'self'", `'nonce-${nonce}'`, "'strict-dynamic'"];
  if (isDev) {
    scriptSources.push("'unsafe-eval'");
  }

  const connectSources = ["'self'", 'https://*.supabase.co'];
  if (supabaseOrigin && !connectSources.includes(supabaseOrigin)) {
    connectSources.push(supabaseOrigin);
  }
  if (apiOrigin && !connectSources.includes(apiOrigin)) {
    connectSources.push(apiOrigin);
  }
  if ((isDev || isLocalhost) && !connectSources.includes('http://localhost:5000')) {
    connectSources.push('http://localhost:5000');
  }

  const directives = [
    "default-src 'self'",
    `script-src ${scriptSources.join(' ')}`,
    `style-src 'self' 'nonce-${nonce}' https://fonts.googleapis.com`,
    "style-src-attr 'unsafe-inline'",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob: https://images.unsplash.com",
    `connect-src ${connectSources.join(' ')}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
  ];

  if (isHttps) {
    directives.push('upgrade-insecure-requests');
  }

  return directives.join('; ');
}
