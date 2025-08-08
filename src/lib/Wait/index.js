/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

export default (timeout: number): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, timeout));
