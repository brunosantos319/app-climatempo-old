/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @flow
 */
import type {IChannelsString} from './_types';
import {translate} from '~/lib/I18n';

class ForecastSkin implements IChannelsString {
  /**
   * Select channel from forecast skin
   * @function getChannel
   * @param {number} skin
   * returns {string} channel - Channel's name
   */
  getChannel(skin: string): string | null {
    if (skin === translate('no-alert')) {
      return 'forecast-skin-low';
    }
    if (skin === translate('attention')) {
      return 'forecast-skin-medium';
    }
    if (skin === translate('prevent')) {
      return 'forecast-skin-high';
    }
    return null;
  }

  /**
   * All channels available
   * @function getListOfChannels
   * returns {array} channels - All channel's name
   */
  getListOfChannels(): Array<string> {
    return ['forecast-skin-low', 'forecast-skin-medium', 'forecast-skin-high'];
  }
}

export default ForecastSkin;
