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
  idlocale?: number,
  id?: number,
};

export type SearchLocationProps = {
  componentId: string,
  isModal: boolean,
};
