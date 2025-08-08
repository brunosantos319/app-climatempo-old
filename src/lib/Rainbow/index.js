/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import {translate} from '~/lib/I18n';

const low = ['3'];
const medium = ['4r'];
const high = ['4', '4t'];

export default (morning: string, afternoon: string): string => {
  if (high.includes(morning) || high.includes(afternoon)) {
    return translate('high-probability');
  } else if (medium.includes(morning) || medium.includes(afternoon)) {
    return translate('medium-probability');
  } else if (low.includes(morning) || low.includes(afternoon)) {
    return translate('low-probability');
  } else {
    return translate('no-probabilty');
  }
};
