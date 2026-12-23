// Unlisted case link: /app?case=<key> opens the Khun Ton factory case without an account.
// Only the SHA-256 of the key is stored here, so neither this repo nor the site gives the link away.
// It hides the page from visitors, not the data: the anonymised inputs are in domain/khunTonData.js.
import { productIds, sampleProjects } from './projects.js';

const KEY_HASH = '79e4c20f49def8305b788dac8f19f88c0f5b9cbf5d428541786fc7e0a994d78b';

export async function isCaseKey(key) {
  if (!key || !globalThis.crypto?.subtle) return false;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key));
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('') === KEY_HASH;
}

// Built fresh on every visit and never saved, so one visitor's edits cannot reach another visitor,
// the demo workspace in this browser, or a signed-in account.
export function caseWorkspace() {
  const projects = sampleProjects();
  return { version: 1, selected: 'solar', projects, active: Object.fromEntries(productIds.map(id => [id, projects.find(p => p.product === id).id])) };
}
