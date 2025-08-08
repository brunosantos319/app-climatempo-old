/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';

export default (StyleSheet.create({
  Chart: {
    height: 54,
    width: 735,
  },

  ChartBox: {
    flexDirection: 'row',
    width: 735,
  },

  ChartInfo: {
    flexDirection: 'row',
    marginTop: 70,
    position: 'absolute',
    width: '100%',
  },

  ChartItem: {
    alignItems: 'center',
    marginLeft: 25,
    width: 35,
  },

  HourChart: {
    color: 'white',
    fontSize: 15,
    // marginTop: 3,
  },

  IconChart: {
    maxHeight: 26,
  },

  Inset: {
    bottom: 10,
    left: 35,
    right: 35,
    top: 25,
  },

  ProbabilityChart: {
    color: 'white',
    fontSize: 13,
    marginTop: 3,
  },

  TemperatureChart: {
    color: 'white',
    fontSize: 16,
  },
}): Object);
