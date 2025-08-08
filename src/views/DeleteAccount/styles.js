/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Bold: {
    fontWeight: '600',
  },

  Container: {
    flex: 1,
    paddingBottom: 15,
  },

  Denim: {
    color: Colors.Denim,
  },

  Input: {
    borderColor: Colors.Mercury,
    borderRadius: 10,
    borderWidth: 1,
    height: 120,
    marginBottom: 20,
    marginTop: 20,
    padding: 15,
  },

  MarginBottom: {
    marginBottom: 10,
  },

  Phrase: {
    marginBottom: 10,
    textAlign: 'justify',
  },

  Text: {
    textAlign: 'justify',
  },

  TextCenter: {
    textAlign: 'center',
  },
}): Object);
