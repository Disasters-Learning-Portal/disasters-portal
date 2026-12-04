import type { CardSimpleProps } from "@teamimpact/veda-ui-blocks";

export type MaxCardsPerRow = 1 | 2 | 3 | 4;

export const getGridColumnClass = (cardCount: number, maxCardsPerRow: MaxCardsPerRow = 4) => {
  if (maxCardsPerRow >= 4 && cardCount % 4 === 0)
    return "grid-col-12 tablet:grid-col-6 desktop:grid-col-3";
  if (maxCardsPerRow >= 3 && cardCount % 3 === 0) return "grid-col-12 tablet:grid-col-4";
  if (maxCardsPerRow >= 2 && cardCount % 2 === 0) return "grid-col-12 tablet:grid-col-6";
  return "grid-col-12";
};

export const getCardSimpleSize = (cardCount: number, maxCardsPerRow: MaxCardsPerRow = 4) => {
  if (maxCardsPerRow >= 4 && cardCount % 4 === 0) return "sm";
  if (maxCardsPerRow >= 3 && cardCount % 3 === 0) return "sm";
  if (maxCardsPerRow >= 2 && cardCount % 2 === 0) return "md";
  return "md";
};

export const getCardSimpleImage = (
  cardCount: number,
  maxCardsPerRow: MaxCardsPerRow = 4,
  images: { horizontalImage: CardSimpleProps["image"]; verticalImage: CardSimpleProps["image"] },
) => {
  if (maxCardsPerRow >= 4 && cardCount % 4 === 0) return images.verticalImage;
  if (maxCardsPerRow >= 3 && cardCount % 3 === 0) return images.verticalImage;
  if (maxCardsPerRow >= 2 && cardCount % 2 === 0) return images.horizontalImage;
  return images.horizontalImage;
};
