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
  CHANGE: '@tabs/CHANGE',
  INTERSTITIAL: '@tabs/INTERSTITIAL',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  change: (current: number): any => ({
    payload: current,
    type: Types.CHANGE,
  }),

  interstitial: (): any => ({
    type: Types.INTERSTITIAL,
  }),
};

/**
 * initial values
 * @type {{value: null}}
 */
const initialState = {
  current: -1,
  fifteenInterstitialDisplayed: false,
};

/**
 * Tabs
 * @param state
 * @param action
 * @return {*}
 */
// Tabs: 0 - Now | 1 - Today | 2 - Fifteen | 3 - Health
export default function (state: any = initialState, action: any): any {
  switch (action.type) {
    case Types.CHANGE: {
      return produce(state, draft => {
        draft.current = action.payload;
      });
    }

    case Types.INTERSTITIAL: {
      return produce(state, draft => {
        draft.fifteenInterstitialDisplayed = true;
      });
    }

    default: {
      return state;
    }
  }
}
