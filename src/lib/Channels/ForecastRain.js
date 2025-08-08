/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @flow
 */
import type {IChannelsNumber} from './_types';

class ForecastRain implements IChannelsNumber {
  /**
   * Select channel from forecast rain
   * @function getChannel
   * @param {number} rain
   * returns {string} channel - Channel's name
   */
  getChannel(rain: number): string | null {
    if (rain === 0) {
      return 'forecast-rain-0'; // 0mm
    }
    if (rain >= 1 && rain <= 5) {
      return 'forecast-rain-5'; // 1mm a 5mm
    }
    if (rain >= 6 && rain <= 10) {
      return 'forecast-rain-10'; // 6mm a 10mm
    }
    if (rain >= 11 && rain <= 15) {
      return 'forecast-rain-15'; // 11mm a 15mm
    }
    if (rain >= 16 && rain <= 20) {
      return 'forecast-rain-20'; // 16mm a 20mm
    }
    if (rain >= 21 && rain <= 25) {
      return 'forecast-rain-25'; // 21mm a 25mm
    }
    if (rain >= 26 && rain <= 30) {
      return 'forecast-rain-30'; // 26mm a 30mm
    }
    if (rain >= 31 && rain <= 35) {
      return 'forecast-rain-35'; // 31mm a 35mm
    }
    if (rain >= 36 && rain <= 40) {
      return 'forecast-rain-40'; // 36mm a 40mm
    }
    if (rain >= 41 && rain <= 45) {
      return 'forecast-rain-45'; // 41mm a 45mm
    }
    if (rain >= 46 && rain <= 50) {
      return 'forecast-rain-50'; // 46mm a 50mm
    }
    if (rain >= 51 && rain <= 55) {
      return 'forecast-rain-55'; // 51mm a 55mm
    }
    if (rain >= 56 && rain <= 69) {
      return 'forecast-rain-60'; // 56mm a 69mm
    }
    if (rain >= 70) {
      return 'forecast-rain-70'; // above 70mm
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
      'forecast-rain-0',
      'forecast-rain-5',
      'forecast-rain-10',
      'forecast-rain-15',
      'forecast-rain-20',
      'forecast-rain-25',
      'forecast-rain-30',
      'forecast-rain-35',
      'forecast-rain-40',
      'forecast-rain-45',
      'forecast-rain-50',
      'forecast-rain-55',
      'forecast-rain-60',
      'forecast-rain-70',
    ];
  }
}

export default ForecastRain;
