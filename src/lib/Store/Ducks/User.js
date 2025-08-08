/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import produce from 'immer';
import type {Email, User, Social, Account} from './_types';

/**
 * Action Types for the image reducer
 */
export const Types = {
  APPLE: '@user/APPLE',
  CHANGE_NAME: '@user/CHANGE_NAME',
  CLEAR: '@user/CLEAR',
  CODE: '@user/CODE',
  CREATE: '@user/CREATE',
  FCM: '@user/FCM',
  FINALLY: '@user/FINALLY',
  LOGIN: '@user/LOGIN',
  NAME: '@user/NAME',
  SOCIAL: '@user/SOCIAL',
};

/**
 * Action Creators
 */
export const ActionCreators = {
  apple: (credentials: Social): any => ({
    payload: credentials,
    type: Types.APPLE,
  }),

  changeName: (person: User | null): any => ({
    payload: person,
    type: Types.CHANGE_NAME,
  }),

  clear: (): any => ({
    type: Types.CLEAR,
  }),

  code: (email: string): any => ({
    payload: {email},
    type: Types.CODE,
  }),

  create: (infos: Account): any => ({
    payload: infos,
    type: Types.CREATE,
  }),

  fcm: (): any => ({
    type: Types.FCM,
  }),

  finally: (person: User | null): any => ({
    payload: person,
    type: Types.FINALLY,
  }),

  login: (credentials: Email): any => ({
    payload: credentials,
    type: Types.LOGIN,
  }),

  name: (name: string): any => ({
    payload: {name},
    type: Types.NAME,
  }),

  social: (credentials: Social): any => ({
    payload: credentials,
    type: Types.SOCIAL,
  }),
};

/**
 * initial values
 * @type {{value: null}}
 */
const initialState = {
  activated: false,
  email: undefined,
  id: undefined,
  name: undefined,
  provider: undefined,
  token: undefined,
};

/**
 * User
 * @param state
 * @param action
 * @return {*}
 */
export default function (state: any = initialState, action: any): any {
  switch (action.type) {
    case Types.FINALLY: {
      return produce(state, draft => {
        if(action.payload === null){
          draft.id = null;
          draft.email = null;
          draft.name = null;
          draft.token = null;
          draft.provider = null;
          draft.activated = false;
        } else{

          let userId;
          if (action.payload && action.payload.userId) {
            userId = action.payload.userId;
          } else if (action.payload && action.payload.id) {
            userId = action.payload.id;
          }
  
          draft.id = userId ? userId : state.id;
  
          draft.email =
            action.payload && action.payload.email
              ? action.payload.email
              : state.email;
  
          draft.name =
            action.payload && action.payload.name
              ? action.payload.name
              : state.name;
  
          draft.token =
            action.payload && action.payload.token
              ? action.payload.token
              : state.token;
  
          draft.activated =
            action.payload && action.payload.activated
              ? action.payload.activated
              : false;
  
          draft.provider =
            action.payload && action.payload.provider
              ? action.payload.provider
              : null;
        }
      });
    }

    case Types.CHANGE_NAME: {
      return produce(state, draft => {
        draft.name =
          action.payload && action.payload.name
            ? action.payload.name
            : state.name;
      });
    }

    case Types.CLEAR: {
      return produce(state, draft => {
        draft.id = undefined;
        draft.email = undefined;
        draft.name = undefined;
        draft.token = undefined;
        draft.provider = undefined;
        draft.activated = false;
      });
    }

    default:
      return state;
  }
}
