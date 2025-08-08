/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import type {IChannelsString} from './_types';
import {translate} from '~/lib/I18n';

class TomorrowSkin implements IChannelsString {
  /**
   * Select channel from tomorrow skin
   * @function getChannel
   * @param {number} skin
   * returns {string} channel - Channel's name
   */
  getChannel(skin: string): string | null {
    if (skin === translate('no-alert')) {
      return 'tomorrow-skin-low';
    }
    if (skin === translate('attention')) {
      return 'tomorrow-skin-medium';
    }
    if (skin === translate('prevent')) {
      return 'tomorrow-skin-high';
    }
    return null;
  }

  /**
   * All channels available
   * @function getListOfChannels
   * returns {array} channels - All channel's name
   */
  getListOfChannels(): Array<string> {
    return ['tomorrow-skin-low', 'tomorrow-skin-medium', 'tomorrow-skin-high'];
  }
}

export default TomorrowSkin;
