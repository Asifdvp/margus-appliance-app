// Thin wrapper over the gtag.js snippet loaded in the root layout. Calls are
// no-ops on the server and when gtag has not loaded (ad blockers, slow
// networks), so tracking can never break a form or a click.
type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void;

export function trackEvent(name: string, params?: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") gtag("event", name, params);
}

// GA4's recommended event for a submitted lead form. Mark "generate_lead" as
// a key event in GA4 (Admin → Events) so form leads show up as conversions.
export function trackLead(formName: "booking" | "contact"): void {
  trackEvent("generate_lead", { form_name: formName });
}
