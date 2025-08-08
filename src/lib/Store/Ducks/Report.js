/**
/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

export const Types = {
  FINALLY: '@report/FINALLY',
  RAIN: '@report/RAIN',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  finally: (): any => ({
    type: Types.FINALLY,
  }),

  rain: (city: Object): any => ({
    payload: city,
    type: Types.RAIN,
  }),
};

/**
 * initial values
 */
const initialState = {};

/**
 * User
 * @param state
 * @param action
 * @return {*}
 */
export default function (state: any = initialState, action: any): any {
  switch (action.type) {
    default:
      return state;
  }
}
