/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
export type Instance = {
  client: any,
  authorization: string | null,
};

export type HttpClass = {
  this: Instance,
  get: function,
  post: function,
};
