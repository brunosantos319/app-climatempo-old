/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
export type Item = {
  label: string | number,
  value: string | number,
};

export type PickerProps = {
  callback: function,
  disabled?: boolean,
  items: Array<Item>,
  placeholder: string,
  value: string | null,
  type: string,
};
