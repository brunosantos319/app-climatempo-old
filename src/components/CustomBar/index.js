/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useEffect} from 'react';
import {
  Animated,
  View,
  TouchableOpacity,
  Image,
  Text,
  StatusBar,
} from 'react-native';
import {Navigation} from 'react-native-navigation';
import {useDispatch, useSelector} from 'react-redux';
import useTimeout from '~/lib/Timeout';
import {walkthroughable, CopilotStep} from 'react-native-copilot';

import {MenuEvents, ShortcutEvents} from '~/lib/Analytics';
import Images from '~/lib/Images';
import Vectors from '~/lib/Vectors';
import {translate} from '~/lib/I18n';
import {NotifyCloseShortcuts} from '~/lib/Notify';

import {ActionCreators as MenuActions} from '~/lib/Store/Ducks/Menu';
import {ActionCreators as ControlActions} from '~/lib/Store/Ducks/Control';
import {ActionCreators as AccordionActions} from '~/lib/Store/Ducks/Accordion';

import type {CustomBarProps} from './_types';
import Styles from './styles';

let lastStatus = null;

const CopilotView = walkthroughable(View);

const CustomBar = (props: CustomBarProps): React$Node => {
  const dispatch = useDispatch();

  // Get data from store
  const {isOpen} = useSelector(state => state.menu);
  const {shortcutsIsOpen} = useSelector(state => state.control);
  const {accordionIsOpen} = useSelector(state => state.accordion);

  const Color = props.color ? {backgroundColor: props.color} : null;
  const Search = Vectors.Search;
  const More = Vectors.More;

  let animation = new Animated.Value(0);

  if (shortcutsIsOpen && !lastStatus) {
    dispatch(MenuActions.set(false));
    Animated.timing(animation, {
      duration: 300,
      toValue: 1,
      useNativeDriver: false,
    }).start(() => {
      lastStatus = 1;
    });
  } else if (lastStatus !== null && !shortcutsIsOpen) {
    dispatch(MenuActions.set(false));
    animation = new Animated.Value(1);
    Animated.timing(animation, {
      duration: 300,
      toValue: 0,
      useNativeDriver: false,
    }).start(() => {
      lastStatus = null;
    });
  }

  const rotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '90deg'],
  });

  const timeout = useTimeout(() => {
    lastStatus = null;
    dispatch(MenuActions.set(true));
  }, 100);

  function OpenMenu() {
    if (!shortcutsIsOpen) {
      MenuEvents.HamburgerMenu();
      dispatch(MenuActions.set(false));
      timeout.start();
    } else {
      NotifyCloseShortcuts();
    }
  }

  function OpenShortcuts() {
    ShortcutEvents.TrackOpenShortcut();
    dispatch(ControlActions.open(!shortcutsIsOpen));
    dispatch(AccordionActions.open(false));
  }

  function OpenAccordion() {
    dispatch(MenuActions.set(false));
    dispatch(AccordionActions.open(!accordionIsOpen));
    dispatch(ControlActions.open(false));
  }

  useEffect(() => {
    Navigation.mergeOptions(props.componentId, {
      sideMenu: {
        left: {
          visible: isOpen || false,
        },
      },
    });
  }, [isOpen]);

  return (
    <React.Fragment>
      <StatusBar backgroundColor={props.color} barStyle="light-content" />
      <View style={[Styles.Box, Color]}>
        <CopilotStep text={translate('tour-menu')} order={1} name="hamburger">
          <CopilotView style={Styles.Container}>
            <TouchableOpacity style={Styles.Top} onPress={OpenMenu}>
              <Image source={Images.Hamburger} style={Styles.Center} />
            </TouchableOpacity>
          </CopilotView>
        </CopilotStep>
        <CopilotStep
          text={translate('tour-favorite')}
          order={2}
          name="favorite">
          <CopilotView style={Styles.Text}>
            <View style={Styles.Top}>
              <TouchableOpacity style={Styles.TitleBox} onPress={OpenAccordion}>
                <Text style={Styles.Title}>{props.title}</Text>
                <Text style={Styles.IconSearch}>
                  <Search width={18} height={18} />
                </Text>
              </TouchableOpacity>
            </View>
          </CopilotView>
        </CopilotStep>
        <CopilotStep
          text={translate('tour-shortcut')}
          order={3}
          name="shortcut">
          <CopilotView style={Styles.Container}>
            <TouchableOpacity style={Styles.Top} onPress={OpenShortcuts}>
              <Animated.View style={{transform: [{rotate}]}}>
                <More width={30} height={30} style={Styles.More} />
              </Animated.View>
            </TouchableOpacity>
          </CopilotView>
        </CopilotStep>
      </View>
    </React.Fragment>
  );
};

export default CustomBar;
