/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

export type CustomBarFavoritesProps = {
  componentId: string,
};

export type FavoritesProps = {
  city: string,
  condition: string,
  position: number,
  current: boolean,
};

export type ContentProps = {
  componentId: string,
};

export type Item = {
  uf: string,
  city: string,
  latitude?: number,
  longitude?: number,
  idcity: number,
  idlocale: number,
  region: string,
  id: number,
};
