/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

// User response type
export type City = {
  uf?: string,
  name?: string,
  localeId?: number,
};

export type User = {
  birthday?: string,
  children?: string,
  city?: City,
  email: string,
  gender?: string,
  id?: string,
  maritalStatus?: string,
  name: string,
  phone?: string,
  token?: string,
};

// Social login input
export type Social = {
  audience: string,
  fcm: string,
  platform: 'android' | 'ios',
  providerPlatform: 'facebbok' | 'google',
  token: string,
  userId: number,
  uuid: string,
};

// Email login input
export type Login = {
  email: string,
  fcm: string,
  password: string,
  platform: 'android' | 'ios',
  uuid: string,
};

// Access
export type Access = {
  platform?: string,
  token?: string,
};

// Feedback
export type Feedback = {
  messageId: string,
  comment: string,
  token: string,
};

// Create account input
export type Account = {
  email: string,
  fcm: string,
  name: string,
  password: string,
  platform: 'android' | 'ios',
  providerPlatform: string,
  target: 'climtempo' | 'lite',
  uuid: string,
};

// Meteorological input
export type Meteorological = {
  chill: number,
  rain: number,
  heat: number,
  token?: string,
};

// Password input
export type Pass = {
  oldPass: string,
  newPass: string,
  repeatPass: string,
  token: string,
};

// Coordinates input
export type Coordinates = {
  latitude: number,
  longitude: number,
  token: string,
};

// Locale result
export type Locale = {
  city: number,
  coordinates: {
    latitude: number,
    longitude: number,
  },
  id: number,
  name: string,
  region: string,
  uf: string,
};

// Moon stages
export type Moon = {
  full: string,
  waning: string,
  new: string,
  growing: string,
};

// Find
export type Find = {
  localeIds: [number],
  token?: string,
};

// Find one
export type FindOne = {
  localeId: number,
  token?: string,
};

// Flooding Info
export type Flooding = {
  bbox: {
    bottom: number,
    left: number,
    rigth: number,
    top: number,
  },
  type: string,
  token: string,
};

// Sun result
export type Sun = {
  locale: {
    localeId: number,
    region: string,
    idCity: number,
  },
  weather: {
    sunrise: string,
    sunset: string,
  },
};

export type Lightning = {
  localeId: number,
  total: number,
};

export type Days = {
  date: string,
  dayOfWeek: string,
  humidity: {
    min: string,
    max: string,
  },
  icon: string,
  rain: {
    probability: number,
    precipitation: number,
  },
  temperature: {
    max: number,
    min: number,
  },
  text: string,
  wind: {
    direction: string,
    maxVelocity: string,
  },
};

export type Temperature = {
  hour: string,
  icon: string,
  temperature: number,
};

export type Fifteen = {
  localeId: number,
  cityId: number,
  region: string,
  data: Days[] | Temperature[],
};
