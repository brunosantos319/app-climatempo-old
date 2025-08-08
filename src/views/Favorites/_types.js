/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import type {Node} from 'react';

export type Element = {
  city: string,
  condition: string,
  enabled: boolean,
  localeId: number | string,
  phrase: string,
  temperature: number | string,
  current: boolean,
  element: any,
  position: any,
};

export type FavoritesProps = {
  componentId: string,
  isModal: boolean,
};

export type BoxProps = {
  enabled: boolean,
};

export type ItemProps = {
  componentId: string,
  element: Element,
  index: number,
  action: function,
  toggle: Node,
  editable: boolean,
  isModal: boolean,
};

export type MessageProps = {
  action: function,
};
