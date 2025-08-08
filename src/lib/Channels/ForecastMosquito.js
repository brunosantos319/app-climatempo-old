/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import type {IChannelsString} from './_types';
import {translate} from '~/lib/I18n';

class ForecastMosquito implements IChannelsString {
  /**
   * Select channel from forecast mosquito
   * @function getChannel
   * @param {number} mosquito
   * returns {string} channel - Channel's name
   */
  getChannel(mosquito: string): string | null {
    if (mosquito.toLowerCase().indexOf(translate('low').toLowerCase()) !== -1) {
      return 'forecast-mosquito-low';
    }

    if (
      mosquito.toLowerCase().indexOf(translate('moderate').toLowerCase()) !== -1
    ) {
      return 'forecast-mosquito-medium';
    }

    if (
      mosquito.toLowerCase().indexOf(translate('moderate').toLowerCase()) !== -1
    ) {
      return 'forecast-mosquito-high';
    }

    return null;
  }

  /**
   * All channels available
   * @function getListOfChannels
   * returns {array} channels - All channel's name
   */
  getListOfChannels(): Array<string> {
    return [
      'forecast-mosquito-low',
      'forecast-mosquito-medium',
      'forecast-mosquito-high',
    ];
  }
}

export default ForecastMosquito;
