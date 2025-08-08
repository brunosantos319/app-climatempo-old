/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState} from 'react';
import {View, Animated, Text, Platform, TouchableOpacity} from 'react-native';
import DatePicker from '@react-native-community/datetimepicker';
import {subYears} from 'date-fns';

import {UserEvents} from '~/lib/Analytics';
import {translate} from '~/lib/I18n';
import Styles from './styles';
import type {DatePickerProps} from './_types';

const CustomDatePicker = (props: DatePickerProps): React$Node => {
  // Local variables
  const hasContent = props.value && props.value.length;
  // Show datePicker
  const [show, setShow] = useState(false);

  // Animation
  const inicial = hasContent ? -5 : 25;
  const top = new Animated.Value(inicial);
  const Animation = {top};

  if (hasContent) {
    // $FlowFixMe: Igonore animation pass props warning
    Animated.timing(top, {
      duration: 300,
      toValue: -5,
      useNativeDriver: false,
    }).start();
  } else {
    // $FlowFixMe: Igonore animation pass props warning
    Animated.timing(top, {
      duration: 300,
      toValue: inicial,
      useNativeDriver: false,
    }).start();
  }

  // Dinamic style
  const Color = hasContent ? Styles.LabelActive : null;
  const CustomStyles = {
    dateIcon: Styles.Icon,
    dateInput: Styles.Input,
    dateText: Styles.Text,
  };

  // Called when date is cahnged
  function DateChange(event: Object, date: string): void {
    UserEvents.UserBirthday();
    setShow(false);
    props.callback(date);
  }

  // Format date
  function DateFormat(date: string | null): Date {
    try {
      if (date) {
        const [day, month, year] = date.split('/');
        const local = new Date(
          parseInt(year, 10),
          parseInt(month, 10) - 1,
          parseInt(day, 10),
        );
        const isValid = local instanceof Date && !isNaN(local);

        if (isValid) {
          return local;
        }
      }

      return new Date();
    } catch (error) {
      return new Date();
    }
  }

  function RenderDatePicker(): React$Node {
    if ((show && Platform.OS === 'android') || Platform.OS === 'ios') {
      return (
        <DatePicker
          value={DateFormat(props.value)}
          mode="date"
          placeholder=" "
          format={translate('date-format')}
          maxDate={subYears(new Date(), 13)}
          confirmBtnText={translate('confirm')}
          cancelBtnText={translate('cancel')}
          customStyles={CustomStyles}
          onChange={DateChange}
        />
      );
    }

    return <Text style={Styles.Text}>{props.value || ' '}</Text>;
  }

  return (
    <View style={Styles.Padding}>
      <Animated.Text style={[Styles.Label, Animation, Color]}>
        {props.placeholder}
      </Animated.Text>
      <TouchableOpacity style={Styles.DatePicker} onPress={() => setShow(true)}>
        {RenderDatePicker()}
      </TouchableOpacity>
    </View>
  );
};

export default CustomDatePicker;
