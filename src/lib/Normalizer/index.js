/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
export default (str: string): string => {
  if (!str && typeof str !== 'string') {
    throw new Error(`Expected a String but got "${typeof str}"`);
  }

  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
};
