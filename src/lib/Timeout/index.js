/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
export default (cb: function, timeout: number = 0): Object => {
  return {
    start: (): void => {
      const t = setTimeout((): void => {
        cb();
        clearTimeout(t);
      }, timeout);
    },
  };
};
