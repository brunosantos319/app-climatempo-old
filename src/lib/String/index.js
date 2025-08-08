/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
export default class StringUtils {
  static Capitalize(s: string): string {
    if (typeof s !== 'string') {
      return '';
    }

    return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
  }

  static Size(s: string, size: number): string {
    if (typeof s !== 'string') {
      return '';
    }

    if (s.length > size) {
      return s.slice(0, size).concat('...');
    }

    return s;
  }
}
