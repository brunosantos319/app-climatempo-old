/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

/**
 * Action Types for the image reducer
 */
export const Types = {
  DELETE_ACCOUNT: '@account/DELETE_ACCOUNT',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  delete: (message: string): any => ({
    payload: {message},
    type: Types.DELETE_ACCOUNT,
  }),
};

/**
 * initial values
 */
const initialState = {};

export default function (state: Object = initialState, action: Object): Object {
  return state;
}
