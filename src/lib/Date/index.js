/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {translate} from '~/lib/I18n';

export default class DateUtils {
  static Current(): string {
    const today = new Date();
    return `${today.getDate()}/${translate('months')[today.getMonth()]}`;
  }

  static DayOfWeek(date: Date = new Date()): string {
    return `${translate('days')[date.getDay()]}`;
  }

  static Month(date: Date = new Date()): string {
    return `${translate('full-months')[date.getMonth()]}`;
  }
}
