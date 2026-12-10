import type { Locator } from '@playwright/test';

// Position and size of an element on the page. Fails with a clear message if the element
// is not rendered, instead of returning null.
export async function boundingBoxOf(locator: Locator) {
  const box = await locator.boundingBox();
  if (!box) {
    throw new Error(`Element has no position on the page: ${locator}`);
  }
  return box;
}
