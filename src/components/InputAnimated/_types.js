/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
export type AnimatedInputProps = {
  callback: function,
  editable?: boolean,
  mask?: string | boolean,
  password?: boolean,
  keyboardType?:
    | 'default'
    | 'number-pad'
    | 'decimal-pad'
    | 'numeric'
    | 'email-address'
    | 'phone-pad',
  onBlur?: function,
  onFocus?: function,
  placeholder: string,
  value: string | null,
};
