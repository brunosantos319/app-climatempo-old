/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';

/**
 * Action Types for the hourly reducer
 */
export const Types = {
  FINALLY_HUMIDITY: '@hourly/FINALLY_HUMIDITY',
  FINALLY_RAIN: '@hourly/FINALLY_RAIN',
  FINALLY_TEMPERATURE: '@hourly/FINALLY_TEMPERATURE',
  FINALLY_WIND: '@hourly/FINALLY_WIND',
  HUMIDITY: '@hourly/HUMIDUTY',
  RAIN: '@hourly/RAIN',
  TEMPERATURE: '@hourly/TEMPERATURE',
  WIND: '@hourly/WIND',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  finallyHumidity: (data: any): any => ({
    payload: data,
    type: Types.FINALLY_HUMIDITY,
  }),

  finallyRain: (data: any): any => ({
    payload: data,
    type: Types.FINALLY_RAIN,
  }),

  finallyTemperature: (data: any): any => ({
    payload: data,
    type: Types.FINALLY_TEMPERATURE,
  }),

  finallyWind: (data: any): any => ({
    payload: data,
    type: Types.FINALLY_WIND,
  }),

  humidity: (): any => ({
    type: Types.HUMIDITY,
  }),

  rain: (): any => ({
    type: Types.RAIN,
  }),

  temperature: (): any => ({
    type: Types.TEMPERATURE,
  }),

  wind: (): any => ({
    type: Types.WIND,
  }),
};

/**
 * initial values
 */
const initialState = {
  humidity: {},
  rain: {},
  temperature: {},
  wind: {},
};

/**
 * User
 * @param state
 * @param action
 * @return {*}
 */
export default function (state: any = initialState, action: any): any {
  switch (action.type) {
    case Types.FINALLY_HUMIDITY: {
      return produce(state, draft => {
        if (action && action.payload && action.payload) {
          draft.humidity = action.payload || state.humidity;
        }
      });
    }

    case Types.FINALLY_RAIN: {
      return produce(state, draft => {
        if (action && action.payload && action.payload) {
          draft.rain = action.payload || state.rain;
        }
      });
    }

    case Types.FINALLY_TEMPERATURE: {
      return produce(state, draft => {
        if (action && action.payload && action.payload) {
          draft.temperature = action.payload || state.temperature;
        }
      });
    }

    case Types.FINALLY_WIND: {
      return produce(state, draft => {
        if (action && action.payload && action.payload) {
          draft.wind = action.payload || state.wind;
        }
      });
    }

    default:
      return state;
  }
}
