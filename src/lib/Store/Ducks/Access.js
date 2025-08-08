/**
/**
 * @author Bruno Henrique <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

/**
 * Action Types for the image reducer
 */
export const Types = {
  FINALLY: '@access/FINALLY',
  SET: '@access/SET',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  finally: (access: string): any => ({
    payload: access,
    type: Types.FINALLY,
  }),

  set: (): any => ({
    type: Types.SET,
  }),
};

/**
 * initial values
 * @type {{value: null}}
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
