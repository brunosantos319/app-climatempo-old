/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Image: {
    marginLeft: 5,
    marginRight: 5,
  },

  Sun: {
    color: Colors.Gray,
    flexDirection: 'row',
    fontSize: 12,
    paddingBottom: 18,
    paddingTop: 5,
  },

  Text: {
    color: Colors.Gray,
    fontSize: 13,
  },
}): Object);
