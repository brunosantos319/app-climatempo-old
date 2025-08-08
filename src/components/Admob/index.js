/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {View, Platform} from 'react-native';
import {
  InterstitialAd,
  BannerAd,
  TestIds,
  AdEventType,
  BannerAdSize,
} from '@react-native-firebase/admob';
import Styles from './Styles';

export const Adunits: Object = Platform.select({
  android: {
    FIFTEEN_INTERSTITIAL: '/1030473/App_Android_interstitial',
    FIFTEEN_MIDDLE_1: '/1030473/App_Android_15dias_middle_1',
    FIFTEEN_MIDDLE_2: '/1030473/App_Android_15dias_middle_2',
    FIFTEEN_MIDDLE_3: '/1030473/App_Android_15dias_middle_3',
    FIFTEEN_STICKY: '/1030473/App_Android_15dias_sticky',
    HEALTH_STICKY: '/1030473/App_Android_saude_sticky',
    HOME_BG: '/1030473/App_Android_BG',
    NOW_MIDDLE: '/1030473/App_Android_agora_middle',
    NOW_STICKY: '/1030473/App_Android_agora_sticky',
    TODAY_STICKY: '/1030473/App_Android_hoje_sticky',
  },
  ios: {
    FIFTEEN_INTERSTITIAL: '/1030473/App_iOS_interstitial',
    FIFTEEN_MIDDLE_1: '/1030473/App_iOS_15dias_middle_1',
    FIFTEEN_MIDDLE_2: '/1030473/App_iOS_15dias_middle_2',
    FIFTEEN_MIDDLE_3: '/1030473/App_iOS_15dias_middle_3',
    FIFTEEN_STICKY: '/1030473/App_iOS_15dias_sticky',
    HEALTH_STICKY: '/1030473/App_iOS_saude_sticky',
    HOME_BG: '/1030473/App_iOS_BG',
    NOW_MIDDLE: '/1030473/App_iOS_agora_middle',
    NOW_STICKY: '/1030473/App_iOS_agora_sticky',
    TODAY_STICKY: '/1030473/App_iOS_hoje_sticky',
  },
});

export default class Admob {
  static interstitial: Object;
  static interstitialLoaded: boolean = false;
  /**
   * Show interstitial
   */
  static InterstitialLoad(
    unitId: string = TestIds.INTERSTITIAL,
    extra: Object,
  ): void {
    this.interstitial = InterstitialAd.createForAdRequest(unitId, {
      networkExtras: {...extra},
    });

    this.interstitial.onAdEvent((type: string): void => {
      if (type === AdEventType.LOADED) {
        this.interstitialLoaded = AdEventType.LOADED;
      }
    });

    this.interstitial.load();
  }

  static InterstitialShow(callback: function = () => null) {
    if (this.interstitialLoaded === AdEventType.LOADED) {
      this.interstitial.show();
      callback();
    }
  }
  /**
   * Show Banner 320x50
   */
  static Banner(
    unitId: string = TestIds.BANNER,
    size: string = BannerAdSize.BANNER,
    extra: any = {},
  ): React$Element<'View'> {
    if (typeof extra !== 'object') {
      throw new Error('Extra data must be a valid javascript object');
    }

    return (
      <View style={Styles.Container}>
        <BannerAd
          size={size}
          unitId={unitId}
          requestOptions={{networkExtras: {...extra}}}
        />
      </View>
    );
  }

  /**
   * Show Full Banner 468x60
   */
  static FullBanner(
    unitId: string = TestIds.BANNER,
    extra: any = {},
  ): React$Element<'View'> {
    return Admob.Banner(unitId, BannerAdSize.FULL_BANNER, extra);
  }

  /**
   * Show Large Banner 320x100
   */
  static LargeBanner(
    unitId: string = TestIds.BANNER,
    extra: any = {},
  ): React$Element<'View'> {
    return Admob.Banner(unitId, BannerAdSize.LARGE_BANNER, extra);
  }

  /**
   * Show Leadboard 728x90
   */
  static Leadboard(
    unitId: string = TestIds.BANNER,
    extra: any = {},
  ): React$Element<'View'> {
    return Admob.Banner(unitId, BannerAdSize.LEADERBOARD, extra);
  }

  /**
   * Show Medium Rectangle 300x250
   */
  static MediumRectangle(
    unitId: string = TestIds.BANNER,
    extra: any = {},
  ): React$Element<'View'> {
    return Admob.Banner(unitId, BannerAdSize.MEDIUM_RECTANGLE, extra);
  }

  /**
   * Show Smart Banner widthx(32,50,90)
   */
  static SmartBanner(
    unitId: string = TestIds.BANNER,
    extra: any = {},
  ): React$Element<'View'> {
    return Admob.Banner(unitId, BannerAdSize.SMART_BANNER, extra);
  }

  /**
   * Show Fluid Banner
   */
  static FluidBanner(
    unitId: string = TestIds.FLUID,
    extra: any = {},
  ): React$Element<'View'> {
    return Admob.Banner(unitId, BannerAdSize.FLUID, extra);
  }

  /**
   * Show Adaptive Banner
   */
  static AdaptiveBanner(
    unitId: string = TestIds.ADAPTIVE_BANNER,
    extra: any = {},
  ) {
    return Admob.Banner(unitId, BannerAdSize.ADAPTIVE_BANNER, extra);
  }
}
