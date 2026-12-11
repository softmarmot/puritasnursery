// Relative path from the current page back to the site root, so files in
// public/ resolve both on the home page and on /catalog/. Set by each entry.
export let siteRoot = './';
export function setSiteRoot(root) {
  siteRoot = root;
}
