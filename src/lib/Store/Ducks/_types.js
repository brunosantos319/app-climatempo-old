/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
// GPS coordinates
export type Coordinates = {
  latitude?: number,
  longitude?: number,
  international?: boolean,
  permission?: boolean,
};

// Image as string Base64
export type ImageBase64 = {
  data: ?string,
  mime: ?string,
};

// User response
export type User = {
  email: string,
  id: string,
  name: string,
  token: string,
  provider?: string,
};

// Email login
export type Email = {
  email: string,
  password: string,
};

// Social login
export type Social = {
  providerPlatform?: string,
  userId: string | null,
  token?: string,
};

export type Meteorological = {
  chill: number,
  rain: number,
  heat: number,
};

export type Password = {
  email: string,
  password: string,
};

export type Account = {
  email: string,
  name: string,
  password: string,
};

export type ChangePassword = {
  oldPass: string,
  newPass: string,
  repeatPass: string,
};

export type City = {
  uf: string,
  name: string,
  localeId: number,
};

export type Category = {
  code: string,
  name: string,
};

export type Infos = {
  name: string,
  birthday: string,
  gender: string,
  maritalStatus: string,
  children: string,
  phone: string,
  city: City,
};

export type Locale = {
  city?: number,
  id?: number,
  name?: string,
  region?: string,
  uf?: string,
};

export type Moon = {
  full: string,
  growing: string,
  new: string,
  waning: string,
};

export type Sun = {
  sunrise: string,
  sunset: string,
};
