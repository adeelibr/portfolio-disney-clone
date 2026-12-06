// Code that navigates with router.push (not a <Link>) calls startNavigation
// so the top progress bar starts at once.
export const NAVIGATION_START_EVENT = "app:navigation-start";
// Fired while a route's loading.tsx skeleton is on screen, so the bar keeps
// running until the real page replaces it.
export const LOADING_SHOWN_EVENT = "app:loading-shown";
export const LOADING_HIDDEN_EVENT = "app:loading-hidden";

export function startNavigation() {
  window.dispatchEvent(new Event(NAVIGATION_START_EVENT));
}
