// mb.io redirects /en to a regional address such as /en-AE, chosen by the visitor's country.
// Tests open pages under /en and compare addresses with localizedPath(), so they give the
// same result from any region.

export const localePrefix = '/en';

function escapeForRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// localizedPath('/explore') matches /en/explore and /en-AE/explore, as a path or a full URL.
// localizedPath('') matches the home page.
export function localizedPath(path: string): RegExp {
  return new RegExp(`/en(-[A-Z]{2})?${escapeForRegExp(path)}/?$`);
}
