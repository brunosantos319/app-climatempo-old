/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
export type TodayProps = {
  componentId: string,
  isModal: boolean,
};

export type HourProps = {
  direction?: any,
  hour?: any,
  humidity?: any,
  icon?: any,
  velocity?: any,
  precipitation?: any,
  temperature?: any,
};

export type HourlyProps = {
  Back: function,
};
