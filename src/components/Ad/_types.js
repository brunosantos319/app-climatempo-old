/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import type {Node} from 'react';

export type Props = {
  children: Node,
  childrenHeight: number,
  childrenStyle: number | Object,
  localeId: number,
  segments: Object,
  small: boolean,
};
