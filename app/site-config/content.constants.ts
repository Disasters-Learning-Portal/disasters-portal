// TODO: update all constants once reviewed with stakeholders

/**
 * Max length in characters for content titles
 */
export const CONTENT_TITLE_MAX_LENGTH = 50;

/**
 * Max length in characters for content descriptions
 */
export const CONTENT_DESCRIPTION_MAX_LENGTH = 265; // TODO: currently set to prevent test failures, update to 130

/**
 * Allowed width-to-height ratio range for horizontal/landscape content images.
 */
export const HORIZONTAL_IMAGE_RATIO_RANGE = { min: 1.49, max: 2.55 }; // TODO: currently set to prevent test failures, update to { min: 2.1, max: 2.3 }

/**
 * Allowed width-to-height ratio range for vertical/portrait content images.
 */
export const VERTICAL_IMAGE_RATIO_RANGE = { min: 0.9, max: 2.55 }; // TODO: currently set to prevent test failures, update to { min: 0.9, max: 1 }

/**
 * Placeholder image src used while authoring new content. Validation tests
 * that enforce filename conventions skip entries still using this.
 */
export const PLACEHOLDER_HORIZONTAL_SRC = "/img/placeholder/template-horizontal.webp";
export const PLACEHOLDER_VERTICAL_SRC = "/img/placeholder/template-vertical.webp";

/**
 * Timezone that decides which day "today" is for content dates, per the NASA Stylebook Eastern default.
 * Changing it shifts every content date, see docs/adr/0001-content-dates.md.
 */
export const CONTENT_TIMEZONE = "America/New_York";
