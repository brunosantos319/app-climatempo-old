/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 */
import messaging from '@react-native-firebase/messaging';
import Temperatures from './Temperatures';
import ForecastRain from './ForecastRain';
import TomorrowRain from './TomorrowRain';
import Lightning from './Lightning';
import ForecastMosquito from './ForecastMosquito';
import TomorrowMosquito from './TomorrowMosquito';
import ForecastSkin from './ForecastSkin';
import TomorrowSkin from './TomorrowSkin';
import ForecastVitaminD from './ForecastVitaminD';

class Subscriber {
  /**
   * Connect to specific channel
   * @function connect
   * @param {string} channel - Channel's name
   * returns {void}
   */
  static connect(channel: string): void {
    const channels = [
      new Temperatures(),
      new ForecastRain(),
      new TomorrowRain(),
      new Lightning(),
      new ForecastMosquito(),
      new TomorrowMosquito(),
      new ForecastSkin(),
      new TomorrowSkin(),
      new ForecastVitaminD(),
    ];

    channels.forEach(instance => {
      if (instance.getListOfChannels().includes(channel)) {
        instance.getListOfChannels().forEach(Subscriber.disconnect);
        messaging().subscribeToTopic(channel);
      }
    });
  }

  /**
   * Disconnect to specific channel
   * @function disconnect
   * @param {string} channel - Channel's name
   * returns {void}
   */
  static disconnect(channel) {
    messaging().unsubscribeFromTopic(channel);
  }
}

export default Subscriber;
