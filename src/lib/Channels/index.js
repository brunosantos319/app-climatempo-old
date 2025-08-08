import Logger from '~/lib/Logger';
import ForecastMosquito from './ForecastMosquito';
import ForecastRain from './ForecastRain';
import ForecastSkin from './ForecastSkin';
import Lightning from './Lightning';
import Temperatures from './Temperatures';
import TomorrowMosquito from './TomorrowMosquito';
import TomorrowRain from './TomorrowRain';
import TomorrowSkin from './TomorrowSkin';
import ForecastVitaminD from './ForecastVitaminD';
import Subscriber from './Subscriber';

import type {ChannelsProps} from './_types';

const Channels = (props: ChannelsProps): void => {
  try {
    const {
      temperature,
      forecastRain,
      tomorrowRain,
      lightning,
      forecastMosquito,
      tomorrowMosquito,
      forecastSkin,
      tomorrowSkin,
      forecastVitaminD,
    } = props;

    if (typeof forecastVitaminD === 'string') {
      Subscriber.connect(new ForecastVitaminD().getChannel(forecastVitaminD));
    }

    if (typeof temperature === 'number') {
      Subscriber.connect(new Temperatures().getChannel(temperature));
    }

    if (typeof forecastRain === 'number') {
      Subscriber.connect(new ForecastRain().getChannel(forecastRain));
    }

    if (typeof tomorrowRain === 'number') {
      Subscriber.connect(new TomorrowRain().getChannel(tomorrowRain));
    }

    if (typeof lightning === 'number') {
      Subscriber.connect(new Lightning().getChannel(lightning));
    }

    if (typeof forecastMosquito === 'string') {
      Subscriber.connect(new ForecastMosquito().getChannel(forecastMosquito));
    }

    if (typeof tomorrowMosquito === 'string') {
      Subscriber.connect(new TomorrowMosquito().getChannel(tomorrowMosquito));
    }

    if (typeof forecastSkin === 'string') {
      Subscriber.connect(new ForecastSkin().getChannel(forecastSkin));
    }

    if (typeof tomorrowSkin === 'string') {
      Subscriber.connect(new TomorrowSkin().getChannel(tomorrowSkin));
    }
  } catch (error) {
    Logger.log('Channels --> Register: ', error);
  }
};

export default Channels;
