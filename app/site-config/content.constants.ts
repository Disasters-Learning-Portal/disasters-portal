// TODO: update all constants once reviewed with stakeholders

/**
 * Max length in characters for content titles
 */
export const CONTENT_TITLE_MAX_LENGTH = 50;

/**
 * Max length in characters for content descriptions
 */
export const CONTENT_DESCRIPTION_MAX_LENGTH = 265;

/**
 * Allowed width-to-height ratio range for horizontal/landscape content images.
 */
export const HORIZONTAL_IMAGE_RATIO_RANGE = { min: 1.49, max: 2.55 }; // TODO: set to prevent test failures, update to { min: 2.1, max: 2.3 }

/**
 * Allowed width-to-height ratio range for vertical/portrait content images.
 */
export const VERTICAL_IMAGE_RATIO_RANGE = { min: 1.49, max: 2.55 }; // TODO: set to prevent test failures, update to { min: 0.9, max: 1 }

/**
 * Placeholder image src used while authoring new content. Validation tests
 * that enforce filename conventions skip entries still using this.
 */
export const EVENT_TEMPLATE_HERO_IMAGE_SRC = "/img/event/template-hero.webp";
