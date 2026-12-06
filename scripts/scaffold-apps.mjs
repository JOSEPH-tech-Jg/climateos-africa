import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function write(rel, content) {
  const file = path.join(root, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content.trimStart());
}

const apps = [
  { name: "admin", pkg: "@climateos/admin", port: 3030, title: "Operations Console" },
  { name: "government", pkg: "@climateos/government", port: 3031, title: "Government Command Center" },
  { name: "analytics", pkg: "@climateos/analytics", port: 3032, title: "Analytics Platform" },
];

const tsconfig = {
  compilerOptions: {
    target: "ES2017",
    lib: ["dom", "dom.iterable", "esnext"],
    allowJs: true,
    skipLibCheck: true,
    strict: true,
    noEmit: true,
    esModuleInterop: true,
    module: "esnext",
    moduleResolution: "bundler",
    resolveJsonModule: true,
    isolatedModules: true,
    jsx: "react-jsx",
    incremental: true,
    plugins: [{ name: "next" }],
    baseUrl: ".",
    paths: { "@/*": ["./src/*"] },
  },
  include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts", ".next/dev/types/**/*.ts"],
  exclude: ["node_modules", ".next"],
};

const nextConfig = `/** @type {import('next').NextConfig} */
const apiTarget =
  process.env.NEXT_PUBLIC_API_PROXY_TARGET ||
  process.env.API_PROXY_TARGET ||
  "http://localhost:4000";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ["@climateos/ui", "@climateos/charts", "@climateos/utilities"],
  async rewrites() {
    return [{ source: "/api/:path*", destination: apiTarget + "/api/:path*" }];
  },
};

module.exports = nextConfig;
`;

const globals = `@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: dark;
}

html,
body {
  min-height: 100%;
  background: #0b0714;
  color: #f7f4ee;
}

body {
  font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
}

.card {
  @apply rounded-2xl border border-white/10 bg-white/[0.04] p-5;
}

.card-title {
  @apply text-sm font-semibold text-white/60;
}

.metric {
  @apply mt-2 text-3xl font-bold tracking-tight;
}

.pill {
  @apply inline-flex items-center rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-white/70;
}

.nav-link {
  @apply flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white;
}

.input {
  @apply min-h-[44px] w-full rounded-xl border border-white/15 bg-black/30 px-3 text-sm text-white placeholder:text-white/40;
}

.btn {
  @apply inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#E9C46A] px-4 text-sm font-semibold text-[#1a1024] transition hover:brightness-110 disabled:opacity-50;
}
`;

const api = `export const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\\/$/, "") || "/api";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  headers.set("Accept", "application/json");
  const response = await fetch(API_BASE + path, { credentials: "include", ...options, headers });
  const text = await response.text();
  let payload: any = null;
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = text;
    }
  }
  if (!response.ok) {
    const message = (payload && typeof payload === "object" && (payload.message || payload.error)) || response.statusText;
    throw new ApiError(Array.isArray(message) ? message.join(", ") : String(message), response.status);
  }
  return payload as T;
}

export const api = {
  get: <T>(path: string, init?: RequestInit) => apiRequest<T>(path, { ...init, method: "GET" }),
  post: <T>(path: string, body?: unknown) =>
    apiRequest<T>(path, { method: "POST", body: body === undefined ? undefined : JSON.stringify(body) }),
};

export function errorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  if (error instanceof Error) return error.message;
  return "Something went wrong.";
}
`;

for (const app of apps) {
  write(`apps/${app.name}/package.json`, JSON.stringify({
    name: app.pkg,
    version: "1.0.0",
    private: true,
    scripts: {
      dev: `next dev --port ${app.port}`,
      build: "next build",
      start: `next start --port ${app.port}`,
      lint: "next lint",
    },
    dependencies: {
      next: "^16.5.0",
      react: "^19.3.1",
      "react-dom": "^19.3.1",
    },
    devDependencies: {
      "@types/node": "^20.0.0",
      "@types/react": "^18.0.0",
      "@types/react-dom": "^18.0.0",
      autoprefixer: "^10.7.1",
      postcss: "^8.4.0",
      tailwindcss: "^3.4.19",
      typescript: "^5.4.5",
    },
  }, null, 2));

  write(`apps/${app.name}/tsconfig.json`, JSON.stringify(tsconfig, null, 2));
  write(`apps/${app.name}/next.config.js`, nextConfig);
  write(`apps/${app.name}/postcss.config.js`, `module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } };\n`);
  write(`apps/${app.name}/tailwind.config.js`, `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
`);
  write(`apps/${app.name}/src/app/globals.css`, globals);
  write(`apps/${app.name}/src/lib/api.ts`, api);
}

console.log("app scaffolds written");
