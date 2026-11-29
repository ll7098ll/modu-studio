/**
 * Per-template content: the brand, tagline and hero copy a template ships with,
 * so every template reads like a real product instead of echoing its own catalogue name.
 */
export interface TemplateScreenCopy {
  /** Page title shown in the page header of this screen. Defaults to the screen name. */
  title?: string;
  /** One-line description under the page title. */
  subtitle?: string;
}

export interface TemplateCopy {
  /** Fictional brand / service name shown in the navigation, footer and headers. */
  brand: string;
  /** One-line value proposition (footer, hero sub copy fallback). */
  tagline: string;
  /** Hero headline for the entry screen. */
  headline: string;
  /** Hero supporting sentence. */
  subcopy: string;
  /** Short badge text above the hero headline. */
  eyebrow?: string;
  /** Primary call-to-action label. */
  ctaPrimary?: string;
  /** Secondary call-to-action label. */
  ctaSecondary?: string;
  /** Keyed by the screen `name` in the blueprint. */
  screens?: Record<string, TemplateScreenCopy>;
}
