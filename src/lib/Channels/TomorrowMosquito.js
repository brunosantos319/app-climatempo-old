/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import type {IChannelsString} from './_types';
import {translate} from '~/lib/I18n';

class TomorrowMosquito implements IChannelsString {
  /**
   * Select channel from tomorrow mosquito
   * @function getChannel
   * @param {number} mosquito
   * returns {string} channel - Channel's name
   */
  getChannel(mosquito: string): string | null {
    if (mosquito) {
      try {
        if (
          mosquito.toLowerCase().indexOf(translate('low').toLowerCase()) !== -1
        ) {
          return 'tomorrow-mosquito-low';
        }

        if (
          mosquito
            .toLowerCase()
            .indexOf(translate('moderate').toLowerCase()) !== -1
        ) {
          return 'tomorrow-mosquito-medium';
        }

        if (
          mosquito.toLowerCase().indexOf(translate('high').toLowerCase()) !== -1
        ) {
          return 'tomorrow-mosquito-high';
        }

        return null;
      } catch (e) {
        return null;
      }
    } else {
      return null;
    }
  }

  /**
   * All channels available
   * @function getListOfChannels
   * returns {array} channels - All channel's name
   */
  getListOfChannels(): Array<string> {
    return [
      'tomorrow-mosquito-low',
      'tomorrow-mosquito-medium',
      'tomorrow-mosquito-high',
    ];
  }
}

export default TomorrowMosquito;
