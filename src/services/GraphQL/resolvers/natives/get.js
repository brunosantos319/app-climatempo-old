/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import Natives from '~/lib/Natives';
import type {Find} from '../../_type';

// $FlowFixMe
export default ({localeIds, tomorrow, token}: Find): Promise<any> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
        query {
          natives: getNativeInfos(localeIds: [${localeIds.join()}], tomorrow: ${!!tomorrow}) {
            cityId: city
            localeId: id
            region
            uv {
              max
              text
              icon
            }
            skin: skindryness {
              text
              icon
            }
            humidity {
              min
              max
              text
              icon
            }
            mosquito {
              text
              icon
            }
            coldFlu {
              text
              icon
            }
          }
        }
      `,
    };

    // Format response
    const format = ({data}: any): any => {
      const response = {};

      data.natives.forEach((native): void => {
        response[native.localeId] = {
          ...native,
          coldFlu: Natives.ColdAndFlu(native.coldFlu.icon),
          mosquito: Natives.Mosquito(native.mosquito.icon),
          skin: Natives.Skin(native.skin.icon),
          uv: Natives.Uv(parseInt(native.uv.max, 10)),
        };
      });

      return response;
    };

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Infos -> Fetch: ', e);
        reject(e);
      });
  });
