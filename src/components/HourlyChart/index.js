/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useMemo} from 'react';
import * as shape from 'd3-shape';
import {Circle, Text as TextSVG, Svg, G} from 'react-native-svg';
import {LineChart} from 'react-native-svg-charts';
import {View, Text} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';

import {translate} from '~/lib/I18n';
import ResolveIcon from '~/lib/ResolveIcon';

import Tooltip from '~/components/Tooltip';
import Styles from './styles';
import type {Decorator, ChartProps} from './_types';

export default (props: ChartProps): React$Node => {
  const {temperature} = props;

  // Format incoming data
  function FormatIncoming(incoming: any[]): Object {
    const series = [];
    const info = incoming
      .map((item, index) => {
        if (item.hour % 2 === 0) {
          series.push(item.temperature);
          return {
            hour: item.hour <= 9 ? `0${item.hour}h` : `${item.hour}h`,
            humidity: item.humidity,
            icon: item.icon,
            key: `${index}-${item.temperature}`,
            temperature: item.temperature,
          };
        }

        return null;
      })
      .filter(item => item);

    return {
      info,
      series,
    };
  }

  // Calculate sine of rectangle triangle
  function getSin(index, arr): number {
    const cathetusB: number = 2;
    const cathetusC: number = index
      ? Math.abs(arr[index - 1] - arr[index])
      : Math.abs(arr[index + 1] - arr[index]);

    const hypotenuse: number = Math.sqrt(
      Math.abs(Math.pow(cathetusB, 2) + Math.pow(cathetusC, 2)),
    );

    return Math.sin(cathetusC / hypotenuse) * -1; // * -1 for quadrant inversion
  }

  // Render slide infos
  function Infos(infos: any[]): React$Node {
    return infos.map((info, index) => {
      const Element = ResolveIcon(info.icon);
      return (
        <View style={Styles.ChartItem} key={info.key}>
          <Text style={Styles.TemperatureChart}>{info.temperature}º</Text>
          <Tooltip index={index}>
            <Text style={Styles.ProbabilityChart}>{info.humidity}%</Text>
            {/* $FlowFixMe */}
          </Tooltip>
          <Element style={Styles.IconChart} height={26} width={26} />
          <Text style={Styles.HourChart}>{info.hour}</Text>
        </View>
      );
    });
  }

  // Render max flag
  function MaxDecorator({x, y, data}: Decorator): React$Node | null {
    const max: number = Math.max(...data);
    const first: number = data.indexOf(max);

    const min: number = Math.min(...data);
    const firstMin: number = data.indexOf(min);

    if (first !== firstMin) {
      return data.map((value, index) => {
        if (value === max && index === first) {
          const key = new Date().getTime();
          return (
            <Svg key={key}>
              <G rotation={getSin(index, data)}>
                <TextSVG
                  key={index}
                  x={x(index + 0.1)}
                  y={y(value + 1)}
                  textAnchor="middle"
                  fill={'white'}>
                  {translate('max')}
                </TextSVG>
              </G>
            </Svg>
          );
        }
      });
    }

    return null;
  }

  // Render min flag
  function MinDecorator({x, y, data}: Decorator): React$Node | null {
    const min: number = Math.min(...data);
    const first: number = data.indexOf(min);

    const max: number = Math.max(...data);
    const firstMax: number = data.indexOf(max);

    if (first !== firstMax) {
      return data.map((value, index) => {
        if (value === min && index === first) {
          const key = new Date().getTime();
          return (
            <Svg key={key}>
              <G rotation={getSin(index, data)}>
                <TextSVG
                  key={index}
                  x={x(index + 0.1)}
                  y={y(value + 1)}
                  textAnchor="middle"
                  fill={'white'}>
                  {translate('min')}
                </TextSVG>
              </G>
            </Svg>
          );
        }
      });
    }

    return null;
  }

  // Render current hour flag
  function HourDecorator({x, y, data}: Decorator): React$Node {
    const now = new Date();
    const time: number = now.getHours();
    const hour: number = parseInt(time / 2, 10);

    return data.map((value, index) => {
      if (index === hour) {
        const key = new Date().getTime();

        return (
          <Svg key={key}>
            <G>
              <Circle
                key={index}
                cx={x(index)}
                cy={y(value)}
                r={4}
                stroke={'rgba(255,255,255,0.2)'}
                strokeWidth={12}
                fill={'white'}
              />
            </G>
          </Svg>
        );
      }
    });
  }

  const SvgStyle = {
    stroke: 'rgba(255, 255, 255)',
    strokeWidth: 1.5,
  };

  const incoming = useMemo(() => FormatIncoming(temperature), [temperature]);
  const about = useMemo(() => Infos(incoming.info), [incoming.info]);

  return useMemo(
    () => (
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
        <View style={Styles.ChartBox}>
          <LineChart
            style={Styles.Chart}
            data={incoming.series}
            curve={shape.curveNatural}
            contentInset={Styles.Inset}
            animate={true}
            animationDuration={30000}
            svg={SvgStyle}>
            {/* $FlowFixMe */}
            <MaxDecorator />
            {/* $FlowFixMe */}
            <MinDecorator />
            {/* $FlowFixMe */}
            <HourDecorator />
          </LineChart>
          <View style={Styles.ChartInfo}>{about}</View>
        </View>
      </ScrollView>
    ),
    [incoming.series],
  );
};
