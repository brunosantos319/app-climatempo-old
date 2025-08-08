/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import Vectors from '~/lib/Vectors';
import Logger from '~/lib/Logger';

export default (icon: string): string => {
  try {
    const Element = Vectors.Icons[icon];

    if (Element) {
      return Element;
    }

    return Vectors.Icons.Default;
  } catch (error) {
    Logger.log('Lib -> ResolveIcon ', error);
    return Vectors.Icons.Default;
  }
};
