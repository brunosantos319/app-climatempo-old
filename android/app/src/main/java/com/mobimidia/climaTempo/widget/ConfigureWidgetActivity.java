package com.mobimidia.climaTempo.widget;

import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProviderInfo;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.location.Location;
import android.os.Bundle;
import android.widget.Toast;

import androidx.core.app.ActivityCompat;

import com.google.firebase.analytics.FirebaseAnalytics;
import com.mobimidia.climaTempo.R;
import com.google.android.gms.location.FusedLocationProviderClient;
import com.google.android.gms.location.LocationServices;
import com.google.android.gms.tasks.OnSuccessListener;
import com.mobimidia.climaTempo.widget.Constants;
import com.mobimidia.climaTempo.widget.Utils;

public class ConfigureWidgetActivity extends Activity {
    private FusedLocationProviderClient mFusedLocationClient;
    int mAppWidgetId = AppWidgetManager.INVALID_APPWIDGET_ID;
    private FirebaseAnalytics mFirebaseAnalytics;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Cancel widget activation when user press back button
        setResult(RESULT_CANCELED);

        // Get widget Id
        Intent intent = getIntent();
        Bundle extras = intent.getExtras();
        if (extras != null) {
            mAppWidgetId = extras.getInt(
                    AppWidgetManager.EXTRA_APPWIDGET_ID,
                    AppWidgetManager.INVALID_APPWIDGET_ID
            );
        }

        // Check if Id is valid
        if (mAppWidgetId == AppWidgetManager.INVALID_APPWIDGET_ID) {
            finish();
            return;
        }

        // Check device connection
        if (!Utils.isNetworkEnabled(getApplicationContext())) {
            Toast.makeText(this, "Sem conexão com a internet", Toast.LENGTH_LONG).show();
            finish();
            return;
        }

        // Check GPS connection
        if (!Utils.isGpsEnabled(getApplicationContext())) {
            Toast.makeText(this, "Precisamos do GPS para identificar a localidade", Toast.LENGTH_LONG).show();
            finish();
            return;
        }

        // Register widget and created event on firebase
        mFirebaseAnalytics = FirebaseAnalytics.getInstance(getApplicationContext());
        mFirebaseAnalytics.logEvent("ANDROID_WIDGET_START", null);

        this.getCoordinates();
        setContentView(R.layout.activity_configure_widget);
    }


    // Delegate provider
    private static Class<?> getAppWidgetProviderClass(Context context, int appWidgetId){
        AppWidgetManager appWidgetManager = AppWidgetManager.getInstance(context);
        AppWidgetProviderInfo appWidgetInfo = appWidgetManager.getAppWidgetInfo(appWidgetId);

        String appWidgetProviderName = appWidgetInfo.provider.getClassName();
        Class<?> myProvider = null;

        try {
            myProvider = Class.forName(appWidgetProviderName);
        } catch (ClassNotFoundException cnf){
            // TODO: implement exception log
        }

        return myProvider;
    }

    // Get coordinates
    public void getCoordinates() {
        // Check GPS permissions
        if (ActivityCompat.checkSelfPermission(this, android.Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED && ActivityCompat.checkSelfPermission(this, android.Manifest.permission.ACCESS_COARSE_LOCATION) != PackageManager.PERMISSION_GRANTED) {
            ActivityCompat.requestPermissions(this, new String[]{android.Manifest.permission.ACCESS_FINE_LOCATION}, Constants.REQUEST_PERMISSION_LOCATION_STATE);
            return;
        }

        // Save location on shared preferences
        mFusedLocationClient = LocationServices.getFusedLocationProviderClient(this);
        mFusedLocationClient.getLastLocation().addOnSuccessListener(this, new OnSuccessListener<Location>() {
                    @Override
                    public void onSuccess(Location location) {
                        SharedPreferences.Editor editor = getSharedPreferences(Constants.SHARED_PREFERENCE_WIDGET_NAME, MODE_PRIVATE).edit();
                        if (location != null) {
                            if(location.getLatitude() != 0 && location.getLongitude() != 0) {
                                editor.putString("latitude", Double.toString(location.getLatitude()));
                                editor.putString("longitude", Double.toString(location.getLongitude()));
                            }
                        }

                        editor.putString(String.valueOf(mAppWidgetId), "true");
                        editor.apply();

                        Intent resultValue = new Intent(AppWidgetManager.ACTION_APPWIDGET_UPDATE, null, getApplicationContext(), getAppWidgetProviderClass(getApplicationContext(), mAppWidgetId));
                        resultValue.putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, mAppWidgetId);
                        resultValue.putExtra("configure", true);
                        sendBroadcast(resultValue);
                        setResult(RESULT_OK, resultValue);
                        finish();
                    }
                });
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String permissions[], int[] grantResults) {
        switch (requestCode) {
            case Constants.REQUEST_PERMISSION_LOCATION_STATE:
                if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
                    this.getCoordinates();
                } else {
                    finish();
                }
        }
    }

}