/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @flow
 */
import type {IChannelsString} from './_types';
import {translate} from '~/lib/I18n';

class ForecastVitaminD implements IChannelsString {
  /**
   * Select channel from forecast vitaminD
   * @function getChannel
   * @param {number} vitaminD
   * returns {string} channel - Channel's name
   */
  getChannel(vitaminD: string): string | null {
    if (vitaminD === translate('low')) {
      return 'forecast-vitamin-d-low';
    }
    if (vitaminD === translate('moderate') || vitaminD === translate('high')) {
      return 'forecast-vitamin-d-medium';
    }
    if (
      vitaminD === translate('very-high') ||
      vitaminD === translate('extreme')
    ) {
      return 'forecast-vitamin-d-high';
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
      'forecast-vitamin-d-low',
      'forecast-vitamin-d-medium',
      'forecast-vitamin-d-high',
    ];
  }
}

export default ForecastVitaminD;
