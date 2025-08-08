/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Geolocation from 'react-native-geolocation-service';
import type {GeoConfig} from './_type';

const configuration = {
  enableHighAccuracy: true,
  maximumAge: 10000,
  timeout: 15000,
};

export default (config: GeoConfig = configuration): Promise<any> => {
  return new Promise((resolve, reject) =>
    Geolocation.getCurrentPosition(resolve, reject, config),
  );
};
