package com.mobimidia.climaTempo;

import android.util.Log;
import com.facebook.react.PackageList;
import com.facebook.react.ReactNativeHost;
import com.facebook.react.ReactPackage;

import com.facebook.soloader.SoLoader;
import com.mobimidia.climaTempo.modules.Hands.AppBehavior.AppBehaviorModule;
import com.mobimidia.climaTempo.modules.Hands.AppBehavior.AppBehaviorPackage;
import com.mobimidia.climaTempo.modules.Hands.GeoBehavior.GeoBehaviorPackage;
import com.mobimidia.climaTempo.modules.Hands.Notification.NotificationPackage;
import com.mobimidia.climaTempo.modules.Tail.TailTargetPackage;
import com.mobimidia.climaTempo.modules.Utils.UtilsPackage;

import com.oblador.vectoricons.VectorIconsPackage;
import com.agontuk.RNFusedLocation.RNFusedLocationPackage;
import com.dieam.reactnativepushnotification.ReactNativePushNotificationPackage;
import com.reactnative.ivpusic.imagepicker.PickerPackage;

import br.com.hands.mdm.libs.android.bundle.MDMBundle;
import br.com.hands.mdm.libs.android.core.MDMCore;
import br.com.hands.mdm.libs.android.core.OnStartListener;
import co.apptailor.googlesignin.RNGoogleSigninPackage;
import com.BV.LinearGradient.LinearGradientPackage;

import androidx.core.app.CoreComponentFactory;
import io.invertase.firebase.app.ReactNativeFirebaseAppPackage;
import io.invertase.firebase.analytics.ReactNativeFirebaseAnalyticsPackage;
import io.invertase.firebase.messaging.ReactNativeFirebaseMessagingPackage;
import io.invertase.firebase.admob.ReactNativeFirebaseAdmobPackage;
import com.horcrux.svg.SvgPackage;
import com.reactnativecommunity.webview.RNCWebViewPackage;

import com.learnium.RNDeviceInfo.RNDeviceInfo;
import com.reactnativecommunity.asyncstorage.AsyncStoragePackage;

import com.reactnativenavigation.NavigationApplication;
import com.reactnativenavigation.react.NavigationReactNativeHost;

import java.util.Arrays;
import java.util.List;

public class MainApplication extends NavigationApplication {

    private final ReactNativeHost mReactNativeHost =
            new NavigationReactNativeHost(this) {
                @Override
                public boolean getUseDeveloperSupport() {
                    return BuildConfig.DEBUG;
                };

                @Override
                protected List<ReactPackage> getPackages() {
                    @SuppressWarnings("UnnecessaryLocalVariable")
                    List<ReactPackage> packages = new PackageList(this).getPackages();
                    packages.add(new TailTargetPackage());
                    packages.add(new GeoBehaviorPackage());
                    packages.add(new NotificationPackage());
                    packages.add(new AppBehaviorPackage());
                    packages.add(new LinearGradientPackage());

                    return packages;
                };

                @Override
                protected String getJSMainModuleName() {
                    return "index";
                };
            };

    @Override
    public ReactNativeHost getReactNativeHost() {
        return mReactNativeHost;
    };

  @Override
  public void onCreate() {
    super.onCreate();
    SoLoader.init(this, false);
    MDMCore.start(getApplicationContext(), getString(R.string.hands_app_id), new OnStartListener() {
       @Override
       public void onStart() {
         MDMCore.setDebugMode(BuildConfig.DEBUG);
         MDMBundle.start(getApplicationContext());
         Log.i("HANDS", "Bundle started!");
       }
    });
  }
}
