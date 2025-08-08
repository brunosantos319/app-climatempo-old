/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
export type InputProps = {
  callback: function,
  editable?: boolean,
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
