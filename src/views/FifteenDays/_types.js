/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
export type TodayProps = {
  componentId: string,
  isModal: boolean,
};

export type FifteenDaysProps = {
  componentId: string,
  isModal: boolean,
};

export type Item = {
  condition: string,
  dayOfMonth: Date,
  dayOfWeek: string,
  max: number,
  min: number,
  phrase: string,
  precipitation: number,
  probability: number | string,
};

export type Sun = {
  sunshine: string,
  sunset: string,
};

export type ItemHeader = {
  dayOfWeek: string,
  date: string,
  temperature: any,
  rain: any,
  icon: any,
  text: string,
  sun: Sun,
};

export type ItemContent = {
  date: string,
  dayOfWeek: string,
  humidity: any,
  icon: string,
  icons: any,
  rain: any,
  rainbow: string,
  temperature: any,
  text: string,
  wind: any,
};

export type Element = {
  item: Item,
  index: number,
  isActive: boolean,
};

export type AccordionHeader = {
  isActive: boolean,
  index: number,
  item: ItemHeader,
};

export type AccordionContent = {
  item: ItemContent,
  index: number,
};
