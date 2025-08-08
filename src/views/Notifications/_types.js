/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
export type NotificationsProps = {
  componentId: string,
  isModal: boolean,
};

export type NotificationProps = {
  title: string,
  hour: string,
  visualized: boolean,
};

export type ModalProps = {
  isEditable: boolean,
  isEnable: boolean,
};
