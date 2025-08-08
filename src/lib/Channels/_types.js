/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @flow
 */
export interface IChannelsString {
  getChannel(value: string): string | null;
  getListOfChannels(): Array<string>;
}

export interface IChannelsNumber {
  getChannel(value: number): string | null;
  getListOfChannels(): Array<string>;
}

export type ChannelsProps = {
  temperature?: number,
  forecastRain?: number,
  tomorrowRain?: number,
  lightning?: number,
  forecastMosquito?: string,
  tomorrowMosquito?: string,
  forecastSkin?: string,
  tomorrowSkin?: string,
};
