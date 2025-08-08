/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
export type HomeProps = {
  componentId: string,
  isModal: boolean,
  start: function,
  copilotEvents: Object,
};

export type Decorator = {
  x: function,
  y: function,
  data: [number],
};

export type SlideProps = {
  city: {
    date: string,
    icon: string,
    localeId: number,
    shortPhrase: string,
    temperatureNow: string,
    thermalSensation: string,
  },
  segments: Object,
};

export type Temperature = {
  hour: number,
  icon: string,
  humidity: number,
  temperature: number,
};

export type ChartProps = {
  temperature: Temperature[],
};
