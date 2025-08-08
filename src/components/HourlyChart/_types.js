/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
export type Decorator = {
  x: function,
  y: function,
  data: number[],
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
