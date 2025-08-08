/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

export type ItemProps = {
  text: string,
  mode?: number,
  last?: boolean,
  type:
    | 'BOLT'
    | 'FIRE'
    | 'FLOODING'
    | 'FLU'
    | 'HUMIDITY'
    | 'MOSQUITO'
    | 'RAIN'
    | 'RAINBOW'
    | 'SKIN'
    | 'TEMPERATURE'
    | 'TWITTER'
    | 'UV'
    | 'PRESSURE'
    | 'WIND',
  min?: any,
  max?: any,
  precipitation?: any,
  probability?: any,
  direction?: any,
  velocity?: any,
  condition?: any,
  pressure?: any,
  bolts?: any,
  focus?: any,
};
