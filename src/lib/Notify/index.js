/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {Alert} from 'react-native';
import {translate} from '~/lib/I18n';

export const NotifyCloseShortcuts = (): void => {
  Alert.alert(
    translate('important'),
    translate('close-shortcuts'),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifyActivationCode = (): void => {
  Alert.alert(
    translate('important'),
    translate('activation-code'),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifyRemovedCity = (city: string): void => {
  Alert.alert(
    translate('important'),
    `${city} ${translate('notify-removed-city')}`,
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifyTerms = (): void => {
  Alert.alert(
    translate('important'),
    translate('notify-terms'),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifyFields = (): void => {
  Alert.alert(
    translate('important'),
    translate('notify-fields'),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifyFieldsLength = (field: string, size: number): void => {
  Alert.alert(
    translate('important'),
    translate('notify-fields-length')
      .replace('$field', field)
      .replace('$size', String(size)),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifyInvalidEmail = (): void => {
  Alert.alert(
    translate('important'),
    translate('notify-invalid-email'),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifyUserNotFound = (): void => {
  Alert.alert(
    translate('important'),
    translate('notify-user-not-found'),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifyEmailNotFound = (): void => {
  Alert.alert(
    translate('important'),
    translate('notify-email-not-found'),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifyEmailSent = (email: string): void => {
  Alert.alert(
    translate('important'),
    translate('notify-email-sent').replace('$email', email),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifyEqualsPassword = (): void => {
  Alert.alert(
    translate('important'),
    translate('notify-equals-password'),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifyChangedPassword = (): void => {
  Alert.alert(
    translate('important'),
    translate('notify-changed-password'),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifyDifferentPassword = (): void => {
  Alert.alert(
    translate('important'),
    translate('notify-different-password'),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifySuggestionSent = (): void => {
  Alert.alert(
    translate('important'),
    translate('notify-suggestion-sent'),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifySuggestionNotSent = (): void => {
  Alert.alert(
    translate('important'),
    translate('notify-suggestion-not-sent'),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifyPreferences = (): void => {
  Alert.alert(
    translate('important'),
    translate('notify-preference'),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifySavedName = (): void => {
  Alert.alert(
    translate('important'),
    translate('notify-saved-name'),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifySavedAboutData = (): void => {
  Alert.alert(
    translate('important'),
    translate('notify-saved-about-data'),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifyLimitFavoriteLocales = (): void => {
  Alert.alert(
    translate('ops'),
    translate('notify-limit-favorite-locales'),
    [{text: 'OK'}],
    {cancelable: false},
  );
};

export const NotifyProfile = (): void => {
  Alert.alert(
    translate('important'),
    translate('notify-profile'),
    [{text: 'OK'}],
    {
      cancelable: false,
    },
  );
};

export const NotifyCreateAccount = (): void => {
  Alert.alert(
    translate('congratulations'),
    translate('notify-create-account'),
    [{text: 'OK'}],
    {
      cancelable: false,
    },
  );
};

export const NotifyActivatedAccount = (callback: function): void => {
  Alert.alert(
    translate('ops'),
    translate('notify-activated-account'),
    [
      {
        onPress: callback,
        text: translate('resend-activation-code'),
      },
      {text: translate('understand')},
    ],
    {
      cancelable: false,
    },
  );
};

export const NotifySendEmailDeleteAccount = (): void => {
  Alert.alert(
    translate('thanks'),
    translate('notify-send-email-delete-account'),
    [{text: 'OK'}],
    {
      cancelable: false,
    },
  );
};

export const NotifySendAlertComment = (): void => {
  Alert.alert(
    translate('ops'),
    translate('notify-send-alertscomment'),
    [{text: 'OK'}],
    {
      cancelable: false,
    },
  );
};
