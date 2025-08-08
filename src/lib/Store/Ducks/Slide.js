/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';

/**
 * Action Types for the image reducer
 */
export const Types = {
  CITY: '@slide/CITY',
  INDEX: '@slide/SET',
  NEXT: '@slide/NEXT',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  city: (city: number | null): any => ({
    payload: {city},
    type: Types.CITY,
  }),

  index: (index: number): any => ({
    payload: {index},
    type: Types.INDEX,
  }),

  next: (next: any): any => ({
    payload: {...next},
    type: Types.NEXT,
  }),
};

/**
 * initial values
 */
const initialState = {
  city: null,
  index: 0,
  next: {date: null, diff: 0},
};

/**
 * Change state
 */
export default function (state: any = initialState, action: any): any {
  switch (action.type) {
    case Types.INDEX: {
      return produce(state, draft => {
        draft.index =
          action.payload && action.payload.index !== null
            ? action.payload.index
            : state.index;
      });
    }

    case Types.CITY: {
      return produce(state, draft => {
        draft.city =
          action.payload && action.payload.city !== null
            ? action.payload.city
            : state.city;
      });
    }

    case Types.NEXT: {
      return produce(state, draft => {
        draft.next =
          action.payload && action.payload.diff && action.payload.date
            ? action.payload
            : state.next;
      });
    }

    default:
      return state;
  }
}
