import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';
import Constants from '~/config/Constants';

export default StyleSheet.create({
  Add: {
    color: Colors.SpringGreen,
    marginRight: 10,
  },

  BoxRenderItem: {
    alignItems: 'center',
    flexDirection: 'row',
    marginLeft: 25,
  },

  Close: {
    backgroundColor: Colors.Opacity,
    flex: 1,
    position: 'relative',
    width: '100%',
  },

  Container: {
    flex: 1,
    flexDirection: 'column',
    height: '100%',
    marginTop: Constants.BAR_HEIGHT,
    position: 'absolute',
    width: '100%',
  },

  Content: {
    backgroundColor: Colors.Ice,
    maxHeight: '70%',
    paddingBottom: 50,
  },

  Denim: {
    color: Colors.Denim,
  },

  Edit: {
    position: 'absolute',
    right: 30,
  },

  Header: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 10,
  },

  Item: {
    fontSize: 16,
    marginLeft: 20,
  },

  ItemBox: {
    alignItems: 'center',
    flexDirection: 'row',
    marginLeft: 25,
    padding: 10,
  },

  List: {
    color: Colors.Denim,
    marginRight: 5,
  },

  Menu: {
    color: Colors.Gray,
    position: 'absolute',
    right: 20,
  },

  Padding: {
    padding: 10,
  },

  Remove: {
    color: Colors.BurntSienna,
    marginRight: 10,
  },

  Shortcut: {
    color: Colors.Gray,
    fontSize: 15,
    marginLeft: 25,
  },

  TitleHeader: {
    alignItems: 'center',
    flexDirection: 'row',
  },
});
