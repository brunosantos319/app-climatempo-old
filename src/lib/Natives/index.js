/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import {translate} from '~/lib/I18n';

export default class Natives {
  // Format phrase about clod and flu
  static ColdAndFlu(str: string): string {
    const condition = str && typeof str === 'string' ? str.toLowerCase() : '';

    if (
      condition.indexOf('low') !== -1 ||
      condition === 'baixo' ||
      condition === 'baixa'
    ) {
      return translate('low-risk');
    }

    if (
      condition.indexOf('medium') !== -1 ||
      condition === 'médio' ||
      condition === 'media' ||
      condition === 'média'
    ) {
      return translate('attention');
    }

    if (
      condition.indexOf('high') !== -1 ||
      condition === 'alto' ||
      condition === 'alta'
    ) {
      return translate('prevent');
    }

    return '--';
  }

  // Format phrase about mosquito
  static Mosquito(str: string): string {
    const condition = str && typeof str === 'string' ? str.toLowerCase() : '';

    if (
      condition.indexOf('low') !== -1 ||
      condition === 'baixo' ||
      condition === 'baixa'
    ) {
      return translate('low');
    }

    if (
      condition.indexOf('medium') !== -1 ||
      condition === 'médio' ||
      condition === 'media' ||
      condition === 'média'
    ) {
      return translate('moderate');
    }

    if (
      condition.indexOf('high') !== -1 ||
      condition === 'alto' ||
      condition === 'alta'
    ) {
      return translate('high');
    }

    return '--';
  }

  // Format phrase about skin
  static Skin(str: string): string {
    const condition = str && typeof str === 'string' ? str.toLowerCase() : '';

    if (
      condition.indexOf('low') !== -1 ||
      condition === 'baixo' ||
      condition === 'baixa' ||
      condition === 'sem alerta'
    ) {
      return translate('no-alert');
    }

    if (
      condition.indexOf('medium') !== -1 ||
      condition === 'médio' ||
      condition === 'media' ||
      condition === 'média'
    ) {
      return translate('attention');
    }

    if (
      condition.indexOf('high') !== -1 ||
      condition === 'alto' ||
      condition === 'alta'
    ) {
      return translate('prevent');
    }

    return '--';
  }

  // Format phrase about UV
  static Uv(condition: number): string {
    if (condition <= 2) {
      return translate('low');
    }

    if (condition <= 5) {
      return translate('moderate');
    }

    if (condition <= 7) {
      return translate('high');
    }

    if (condition <= 10) {
      return translate('very-high');
    }

    if (condition >= 11) {
      return translate('extreme');
    }

    return '--';
  }
}
