// @ts-check
import { defineConfig } from 'astro/config';

function normalizeBase(value) {
  if (!value || value === '/') return '/';
  const withLead = value.startsWith('/') ? value : `/${value}`;
  return withLead.endsWith('/') ? withLead : `${withLead}/`;
}

const site = process.env.SITE_URL?.trim() || undefined;
const base = normalizeBase(process.env.BASE_PATH?.trim() || '/');

// https://astro.build/config
export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
  },
});
