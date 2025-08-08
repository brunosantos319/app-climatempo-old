/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import type {IChannelsNumber} from './_types';

class Temperatures implements IChannelsNumber {
  /**
   * Select channel from temperature
   * @function getChannel
   * @param {number} temperature
   * returns {string} channel - Channel's name
   */
  getChannel(temperature: number): string | null {
    if (temperature <= -15) {
      return 'minus-15'; // under -14
    }
    if (temperature >= -14 && temperature <= -10) {
      return 'minus-10'; // -14 a -10
    }
    if (temperature >= -9 && temperature <= -5) {
      return 'minus-5'; // -9 a -5
    }
    if (temperature >= -4 && temperature <= 0) {
      return '0'; // -4 a 0
    }
    if (temperature >= 1 && temperature <= 9) {
      return 'plus-1'; // 0 a 9
    }
    if (temperature >= 10 && temperature <= 14) {
      return 'plus-10'; // 10 a 14
    }
    if (temperature >= 15 && temperature <= 19) {
      return 'plus-15'; // 15 a 19
    }
    if (temperature >= 20 && temperature <= 24) {
      return 'plus-20'; // 20 a 24
    }
    if (temperature >= 25 && temperature <= 29) {
      return 'plus-25'; // 25 a 29
    }
    if (temperature >= 30 && temperature <= 34) {
      return 'plus-30'; // 30 a 24
    }
    if (temperature >= 35 && temperature <= 39) {
      return 'plus-35'; // 35 a 39
    }
    if (temperature >= 40 && temperature <= 44) {
      return 'plus-40'; // 40 a 44
    }
    if (temperature >= 45) {
      return 'plus-45'; // above 44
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
      'minus-15',
      'minus-10',
      'minus-5',
      '0',
      'plus-1',
      'plus-10',
      'plus-15',
      'plus-20',
      'plus-25',
      'plus-30',
      'plus-35',
      'plus-40',
      'plus-45',
    ];
  }
}

export default Temperatures;
