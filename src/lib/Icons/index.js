/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

export default (icon: string): string => {
  const hours = new Date().getHours();
  return (hours < 6 || hours >= 18) && icon !== '3tm' ? `${icon}n` : icon;
};
