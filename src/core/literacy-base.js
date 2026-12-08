// Where the shared literacy pack (ludimi-literacy) is. ludimi.org sets window.LUDIMI_SHARED.literacy
// (its game-runtime.js) to the release it serves at /_shared/literacy/; everywhere else, vendor/literacy/
// beside the app, which npm start, npm test and npm run check link to a ludimi-literacy checkout
// (scripts/link-literacy.mjs). The release must match literacy.lock.json (a test checks).
export const LITERACY_RELEASE = "v1";
export const LITERACY = globalThis.LUDIMI_SHARED?.literacy || new URL(`../../vendor/literacy/${LITERACY_RELEASE}/`, import.meta.url).href;
