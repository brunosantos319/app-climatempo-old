/* eslint-disable no-console */
/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
export default {
  log: (location: string, e: any = ''): void => {
    // $FlowFixMe
    if (__DEV__) {
      console.log(location, e);
    }
  },
};
