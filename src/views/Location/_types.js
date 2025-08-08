/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
export type Item = {
  uf: string,
  city: string,
  latitude?: number,
  longitude?: number,
  idcity: number,
  idlocale: number,
  region: string,
};

export type SearchLocationProps = {
  componentId: string,
};
