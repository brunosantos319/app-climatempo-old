/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {View, Text, TextInput} from 'react-native';
import {Navigation} from 'react-native-navigation';

import Analytics, {UserEvents} from '~/lib/Analytics';
import Colors from '~/lib/Colors';
import Container from '~/components/Container';
import {translate} from '~/lib/I18n';
import {ActionCreators as InfosActions} from '~/lib/Store/Ducks/Infos';
import {NotifySuggestionSent, NotifySuggestionNotSent} from '~/lib/Notify';

import Bar from '~/components/Bar';
import LoginButton from '~/components/LoginButton';

import Styles from './styles';
import type {SuggestionsProps} from './_types';

const Suggestions = (props: SuggestionsProps): React$Node => {
  const user = useSelector(state => state.user);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);


  // Disable drawer menu and set navigation bar
  Navigation.mergeOptions(props.componentId, {
    sideMenu: {
      left: {
        enabled: false,
      },
    },
  });

  const dispatch = useDispatch();

  // Local variables
  const [suggestions, setSuggestions] = useState('');

  // Save informations about user
  function Save(): void {
    UserEvents.SaveSuggestion();
    const formatSuggestion = suggestions
      .split(' ')
      .filter(i => i.trim().length)
      .join(' ');

    if (suggestions && formatSuggestion.length <= 10) {
      NotifySuggestionNotSent();
    } else {
      dispatch(InfosActions.suggestion(formatSuggestion));
      NotifySuggestionSent();
    }
  }
  
  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.SUGGESTION,
    });
  },[])

  return (
    <React.Fragment>
      <Bar
        componentId={props.componentId}
        title={translate('suggestions')}
        isModal={props.isModal}
        titleColor={Colors.White}
        arrowColor={Colors.White}
      />
      <Container color={Colors.White} bar>
        <View style={Styles.Container}>
          <Text style={Styles.Text}>{translate('suggestions-text')}</Text>
          <TextInput
            onChangeText={setSuggestions}
            editable
            placeholder={translate('write-your-message')}
            value={suggestions}
            multiline
            maxLength={150}
            style={Styles.Input}
          />

          <LoginButton
            text={translate('save')}
            color={Colors.Denim}
            border={Colors.Denim}
            callback={Save}
          />
        </View>
      </Container>
    </React.Fragment>
  );
};

export default Suggestions;
