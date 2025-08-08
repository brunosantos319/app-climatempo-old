/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @flow
 */
import type {IChannelsNumber} from './_types';

class Lightning implements IChannelsNumber {
  /**
   * Select channel from lightning
   * @function getChannel
   * @param {number} lightning
   * returns {string} channel - Channel's name
   */
  getChannel(lightning: number): string | null {
    if (lightning <= 10) {
      return 'lightning-10'; // 0 a 10
    }
    if (lightning >= 11 && lightning <= 50) {
      return 'lightning-50'; // 11  a 50
    }
    if (lightning >= 51 && lightning <= 100) {
      return 'lightning-100'; // 51 a 100
    }
    if (lightning >= 101 && lightning <= 200) {
      return 'lightning-200'; // 101  a 200
    }
    if (lightning >= 201 && lightning <= 500) {
      return 'lightning-500'; // 201 a 500
    }
    if (lightning >= 501 && lightning <= 1000) {
      return 'lightning-1000'; // 501 a 1000
    }
    if (lightning >= 1001 && lightning <= 3000) {
      return 'lightning-3000'; // 1001 a 3000
    }
    if (lightning >= 3001 && lightning <= 5000) {
      return 'lightning-5000'; // 3001 a 4999
    }
    if (lightning >= 5001) {
      return 'lightning-5000-plus'; // above 5000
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
      'lightning-10',
      'lightning-50',
      'lightning-100',
      'lightning-200',
      'lightning-500',
      'lightning-1000',
      'lightning-3000',
      'lightning-5000',
      'lightning-5000-plus',
    ];
  }
}

export default Lightning;
