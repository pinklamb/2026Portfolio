// Writes one SVG image per skill to public/icons/skills/, coloured in turn from the guide's palette.
// Simple Icons where they exist; simple line icons for AWS, Twilio, SQL, LLM agents and Llama.
// Run again after changing the list: node scripts/make-skill-icons.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import * as si from 'simple-icons';

const COLOURS = ['#d9786f', '#d99a5f', '#d9bf6a', '#7fbf8c', '#6fbcc6', '#8f9fe0', '#a993d6', '#d07fbb'];

const SIMPLE = {
  Python: si.siPython, Rust: si.siRust, TypeScript: si.siTypescript, JavaScript: si.siJavascript, Java: si.siOpenjdk,
  C: si.siC, 'C++': si.siCplusplus, React: si.siReact, Vite: si.siVite, 'Tailwind CSS': si.siTailwindcss,
  'Node.js': si.siNodedotjs, Express: si.siExpress, FastAPI: si.siFastapi, GCP: si.siGooglecloud, Docker: si.siDocker,
  Terraform: si.siTerraform, Caddy: si.siCaddy, Linux: si.siLinux, 'GitHub Actions': si.siGithubactions,
  Railway: si.siRailway, Vercel: si.siVercel, Stripe: si.siStripe, 'MCP servers': si.siModelcontextprotocol,
};

const LINE = {
  AWS: '<path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 9.2 4.4 4.4 0 0 0 7 18Z"/>',
  SQL: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
  Twilio: '<path d="M4 5h16v11H9l-5 4Z"/><path d="M8 10.5h8"/>',
  'LLM agents': '<circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="M11 7 6 16M13 7l5 9M7.2 18h9.6"/>',
  Llama: '<path d="M12 3c.6 4 2.4 6.4 6.5 7-4.1.6-5.9 3-6.5 7-.6-4-2.4-6.4-6.5-7 4.1-.6 5.9-3 6.5-7Z"/>',
};

/** In the guide's order. Keep in step with SKILLS in lib/data.ts. */
const ORDER = [
  'Python', 'Rust', 'TypeScript', 'JavaScript', 'Java', 'C', 'C++', 'SQL', 'React', 'Vite', 'Tailwind CSS',
  'Node.js', 'Express', 'FastAPI', 'AWS', 'GCP', 'Docker', 'Terraform', 'Caddy', 'Linux', 'GitHub Actions',
  'Railway', 'Vercel', 'Stripe', 'Twilio', 'MCP servers', 'LLM agents', 'Llama',
];

export const slug = (name) => name.toLowerCase().replace(/\+/g, 'p').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const out = new URL('../public/icons/skills/', import.meta.url);
mkdirSync(out, { recursive: true });
ORDER.forEach((name, i) => {
  const colour = COLOURS[i % COLOURS.length];
  const body = SIMPLE[name]
    ? `<path fill="${colour}" d="${SIMPLE[name].path}"/>`
    : `<g fill="none" stroke="${colour}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${LINE[name]}</g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="40" height="40">${body}</svg>\n`;
  writeFileSync(new URL(`${slug(name)}.svg`, out), svg);
});
console.log(`wrote ${ORDER.length} icons`);
