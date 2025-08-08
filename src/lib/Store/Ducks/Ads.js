/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';

/**
 * Action Types for the user reducer
 */
export const Types = {
  CHANGE: '@ads/CHANGE',
  SEGMENTS: '@ads/SEGMENTS',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  change: (city: number, open: boolean = true): any => ({
    payload: {city, open},
    type: Types.CHANGE,
  }),

  segments: (city: number | null, segments: Object = {}): any => ({
    payload: {city, segments},
    type: Types.SEGMENTS,
  }),
};

/**
 * initial values
 * @type {{value: null}}
 */
const initialState = {
  cities: {},
  segments: {},
};

/**
 * Tabs
 * @param state
 * @param action
 * @return {*}
 */
export default function (state: any = initialState, action: any): any {
  switch (action.type) {
    case Types.CHANGE: {
      return produce(state, draft => {
        if (
          action &&
          action.payload &&
          action.payload.city &&
          Object.hasOwnProperty.call(action.payload, 'open')
        ) {
          draft.cities[action.payload.city] = action.payload.open;
        }
      });
    }

    case Types.SEGMENTS: {
      return produce(state, draft => {
        if (
          action &&
          action.payload &&
          action.payload.city &&
          action.payload.segments &&
          Object.keys(action.payload.segments).length
        ) {
          draft.segments[action.payload.city] = action.payload.segments;
        }
      });
    }

    default: {
      return state;
    }
  }
}
