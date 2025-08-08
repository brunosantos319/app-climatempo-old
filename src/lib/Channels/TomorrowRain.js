/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import type {IChannelsNumber} from './_types';

class TomorrowRain implements IChannelsNumber {
  /**
   * Select channel from tomorrow rain
   * @function getChannel
   * @param {number} rain
   * returns {string} channel - Channel's name
   */
  getChannel(rain: number): string | null {
    if (rain === 0) {
      return 'tomorrow-rain-0'; // 0mm
    }
    if (rain >= 1 && rain <= 5) {
      return 'tomorrow-rain-5'; // 1mm a 5mm
    }
    if (rain >= 6 && rain <= 10) {
      return 'tomorrow-rain-10'; // 6mm a 10mm
    }
    if (rain >= 11 && rain <= 15) {
      return 'tomorrow-rain-15'; // 11mm a 15mm
    }
    if (rain >= 16 && rain <= 20) {
      return 'tomorrow-rain-20'; // 16mm a 20mm
    }
    if (rain >= 21 && rain <= 25) {
      return 'tomorrow-rain-25'; // 21mm a 25mm
    }
    if (rain >= 26 && rain <= 30) {
      return 'tomorrow-rain-30'; // 26mm a 30mm
    }
    if (rain >= 31 && rain <= 35) {
      return 'tomorrow-rain-35'; // 31mm a 35mm
    }
    if (rain >= 36 && rain <= 40) {
      return 'tomorrow-rain-40'; // 36mm a 40mm
    }
    if (rain >= 41 && rain <= 45) {
      return 'tomorrow-rain-45'; // 41mm a 45mm
    }
    if (rain >= 46 && rain <= 50) {
      return 'tomorrow-rain-50'; // 46mm a 50mm
    }
    if (rain >= 51 && rain <= 55) {
      return 'tomorrow-rain-55'; // 51mm a 55mm
    }
    if (rain >= 56 && rain <= 69) {
      return 'tomorrow-rain-60'; // 56mm a 69mm
    }
    if (rain >= 70) {
      return 'tomorrow-rain-70'; // above 70mm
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
      'tomorrow-rain-0',
      'tomorrow-rain-5',
      'tomorrow-rain-10',
      'tomorrow-rain-15',
      'tomorrow-rain-20',
      'tomorrow-rain-25',
      'tomorrow-rain-30',
      'tomorrow-rain-35',
      'tomorrow-rain-40',
      'tomorrow-rain-45',
      'tomorrow-rain-50',
      'tomorrow-rain-55',
      'tomorrow-rain-60',
      'tomorrow-rain-70',
    ];
  }
}

export default TomorrowRain;
