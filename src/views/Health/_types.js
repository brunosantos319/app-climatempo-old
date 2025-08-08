/**
 * @author Bruno <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

export type ItemHeader = {
  attention: string,
  icon: number | string,
  type: string,
};

export type ItemContent = {
  firstPhrase: string,
  secondPhrase: string,
};

export type HealthProps = {
  componentId: string,
  isModal: boolean,
};

export type AccordionHeaderProps = {
  isActive: boolean,
  item: ItemHeader,
};

export type AccordionContentProps = {
  item: ItemContent,
};
