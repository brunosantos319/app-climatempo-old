package com.mobimidia.climaTempo.modules.Hands.Notification;

import android.util.Log;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.google.android.gms.common.ConnectionResult;
import com.google.android.gms.common.GoogleApiAvailability;

import br.com.hands.mdm.libs.android.core.MDMCore;
import br.com.hands.mdm.libs.android.notification.MDMInApp;
import br.com.hands.mdm.libs.android.notification.MDMNotification;

public class NotificationModule extends ReactContextBaseJavaModule {
    /**
     * Module name
     * */
    private final String NAME = "Notification";

    /**
     * Application context
     * */
    private ReactApplicationContext context = null;

    /**
     * Constructor
     * */
    public NotificationModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.context = reactContext;
    }

    /**
     * Check if have Google API
     * */
    protected boolean hasPermissions() {
        final GoogleApiAvailability googleAPI = GoogleApiAvailability.getInstance();
        final int result = googleAPI.isGooglePlayServicesAvailable(this.context);

        if (result != ConnectionResult.SUCCESS && googleAPI.isUserResolvableError(result)) {
            googleAPI.getErrorDialog(this.context.getCurrentActivity(), result, 9000).show();

            return false;
        }

        return true;
    }

    @ReactMethod
    public void init(@NonNull Boolean status) {
        try {
            if (hasPermissions()) {
                MDMCore.setDebugMode(status);
                MDMNotification.start(this.context);
                Log.i("HANDS:Notification: ", " STARTED");
            }
        } catch (Exception e) {
            Log.e("HANDS:Notification: ", String.valueOf(e.getMessage()));
        }

    }

    /**
     * Module name
     * @return String
     */
    @NonNull
    @Override
    public String getName() {
        return NAME;
    }
}
