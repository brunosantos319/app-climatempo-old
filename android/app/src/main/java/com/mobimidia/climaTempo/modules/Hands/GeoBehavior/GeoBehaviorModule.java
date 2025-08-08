package com.mobimidia.climaTempo.modules.Hands.GeoBehavior;

import android.Manifest;
import android.annotation.SuppressLint;
import android.content.pm.PackageManager;
import android.os.Build;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.core.app.ActivityCompat;

import com.facebook.react.BuildConfig;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.google.android.gms.common.ConnectionResult;
import com.google.android.gms.common.GoogleApiAvailability;

import java.util.Objects;

import br.com.hands.mdm.libs.android.core.MDMCore;
import br.com.hands.mdm.libs.android.geobehavior.MDMGeoBehavior;

public class GeoBehaviorModule extends ReactContextBaseJavaModule {
    /**
     * Module name
     * */
    private final String NAME = "Geobehavior";

    /**
     * Application context
     * */
    private ReactApplicationContext context = null;

    /**
     * Constructor
     * */
    public GeoBehaviorModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.context = reactContext;
    }


    /**
     * Check if have Google API
     * */
//    @SuppressLint("InlinedApi")
    @ReactMethod
    protected void getPermissions() {
        try {
            final GoogleApiAvailability googleAPI = GoogleApiAvailability.getInstance();
            final int result = googleAPI.isGooglePlayServicesAvailable(this.context);

            if (result != ConnectionResult.SUCCESS && googleAPI.isUserResolvableError(result)) {
                googleAPI.getErrorDialog(this.context.getCurrentActivity(), result, 9000).show();
            }

            if (/* ActivityCompat.checkSelfPermission(this.context,
                    Manifest.permission.ACCESS_BACKGROUND_LOCATION) != PackageManager.PERMISSION_GRANTED
                    && */ ActivityCompat.checkSelfPermission(this.context,
                    Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED
                    && ActivityCompat.checkSelfPermission(this.context,
                    Manifest.permission.ACCESS_COARSE_LOCATION) != PackageManager.PERMISSION_GRANTED
                    && ActivityCompat.checkSelfPermission(this.context,
                    Manifest.permission.ACTIVITY_RECOGNITION) != PackageManager.PERMISSION_GRANTED) {

                    // Requisitar permissão de geolocalização
                    ActivityCompat.requestPermissions(Objects.requireNonNull(this.context.getCurrentActivity()), new String[]{
                            Manifest.permission.ACCESS_COARSE_LOCATION,
                            Manifest.permission.ACCESS_FINE_LOCATION,
                            // Manifest.permission.ACCESS_BACKGROUND_LOCATION,
                            Manifest.permission.ACTIVITY_RECOGNITION,
                            Manifest.permission.WRITE_EXTERNAL_STORAGE,
                            Manifest.permission.READ_EXTERNAL_STORAGE,
                    }, 200);
            }
        } catch (Exception e) {
            Log.i("HANDS", String.valueOf(e.getMessage()));
        }
    }

    /**
     * Init MDMGeoBehavior
     * */
    @ReactMethod
    public void init(@NonNull Boolean status) {
        try {
            if (MDMGeoBehavior.checkPermissions(this.context)) {
                MDMCore.setDebugMode(status);
                MDMGeoBehavior.start(this.context);
                Log.i("HANDS:GeoBehavior: ", " STARTED");
            }
        } catch (Exception e) {
            Log.e("HANDS:GeoBehavior: ", String.valueOf(e.getMessage()));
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
