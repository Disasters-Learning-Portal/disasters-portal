import { CardSimple } from "@teamimpact/veda-ui-blocks";
import type { ReactNode } from "react";
import {
  getCardSimpleImage,
  getCardSimpleSize,
  getGridColumnClass,
  type MaxCardsPerRow,
} from "@/app/components/component.helpers";
import { Section, type SectionProps } from "@/app/components/Section";
import type { makeCardSimpleProps } from "@/app/site-config/content.helpers";

type SectionCardSimpleProps = SectionProps & {
  sectionHeading?: ReactNode;
  maxCardsPerRow?: MaxCardsPerRow;
  cards: ReturnType<typeof makeCardSimpleProps>[];
};

export const SectionCardSimple = ({
  sectionHeading,
  cards,
  maxCardsPerRow,
  children,
  ...sectionProps
}: SectionCardSimpleProps) => {
  const gridColumnClass = getGridColumnClass(cards.length, maxCardsPerRow);
  const cardSimpleSize = getCardSimpleSize(cards.length, maxCardsPerRow);

  return (
    <Section {...sectionProps}>
      {sectionHeading && sectionHeading}
      <div className="grid-row grid-gap-2 margin-bottom-neg-2">
        {cards.map(({ id, horizontalImage, verticalImage, ...rest }) => (
          <div key={id} className={`${gridColumnClass} margin-bottom-2 height-card-md`}>
            <CardSimple
              {...rest}
              image={getCardSimpleImage(cards.length, maxCardsPerRow, {
                horizontalImage,
                verticalImage,
              })}
              size={cardSimpleSize}
              colorMode="dark"
            />
          </div>
        ))}
      </div>
      {children}
    </Section>
  );
};
