/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

/**
 * Action Types
 */
export const Types = {
  FEEDBACK: '@alerts/FEEDBACK',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  feedback: ({comment, messageId}: Object): any => ({
    payload: {comment, messageId},
    type: Types.FEEDBACK,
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
