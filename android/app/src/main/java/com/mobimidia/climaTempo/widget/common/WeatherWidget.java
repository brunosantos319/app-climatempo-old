package com.mobimidia.climaTempo.widget.common;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.widget.RemoteViews;

import com.google.firebase.analytics.FirebaseAnalytics;
import com.mobimidia.climaTempo.*;
import com.mobimidia.climaTempo.R;
import com.mobimidia.climaTempo.widget.Constants;
import com.mobimidia.climaTempo.widget.UpdateWidgetService;
import com.mobimidia.climaTempo.widget.Utils;

import java.util.Calendar;

import static android.content.Context.MODE_PRIVATE;

public class WeatherWidget extends AppWidgetProvider {

    // Workaround for call once time GPS permission
    private static boolean firstConnect = true;

    private FirebaseAnalytics mFirebaseAnalytics;

    @Override
    public void onReceive(Context context, Intent intent) {
        // GPS and BOOT call
        if (intent.getAction().equals("android.location.PROVIDERS_CHANGED") || intent.getAction().equals("android.intent.action.BOOT_COMPLETED")) {
            if(Utils.isGpsEnabled(context) && Utils.isNetworkEnabled(context)) {
                if(firstConnect) {
                    firstConnect = false;
                    AppWidgetManager appWidgetManager = AppWidgetManager.getInstance(context.getApplicationContext());
                    ComponentName thisWidget = new ComponentName(context.getApplicationContext(), WeatherWidget.class);
                    int[] appWidgetIds = appWidgetManager.getAppWidgetIds(thisWidget);
                    this.onUpdate(context, appWidgetManager, appWidgetIds);
                }
            } else {
                if(!firstConnect) {
                    firstConnect = true;
                }
            }

            return;
        }

        // Call by config activity
        if (intent.getAction() == "android.appwidget.action.APPWIDGET_UPDATE") {
            Bundle bundle = intent.getExtras();
            RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.weather_widget);
            if (bundle != null) {
                if (bundle.getBoolean("configure", false)) {
                    if(Utils.isGpsEnabled(context) && Utils.isNetworkEnabled(context)) {
                        AppWidgetManager appWidgetManager = AppWidgetManager.getInstance(context.getApplicationContext());
                        ComponentName thisWidget = new ComponentName(context.getApplicationContext(), WeatherWidget.class);
                        int[] appWidgetIds = appWidgetManager.getAppWidgetIds(thisWidget);
                        this.onUpdate(context, appWidgetManager, appWidgetIds);
                    }
                    return;
                }
            }
        }

        // Call by service update
        if (intent.getAction() == "android.appwidget.action.APPWIDGET_UPDATE") {
            super.onReceive(context, intent);
            Bundle bundle = intent.getExtras();
            RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.weather_widget);
            if (bundle != null) {
                if(!bundle.getString("max", "").equals("")) {
                    Integer widgetId = bundle.getInt(AppWidgetManager.EXTRA_APPWIDGET_ID);

                    String city = bundle.getString("city");
                    String uf = bundle.getString("uf");
                    String icon = bundle.getString("icon");
                    String shortPhrase = bundle.getString("shortPhrase");
                    String temperatureNow = bundle.getString("temperatureNow");
                    String min = bundle.getString("min");
                    String max = bundle.getString("max");

                    Calendar c = Calendar.getInstance();
                    int hours = c.get(Calendar.HOUR_OF_DAY);
                    int minutes = c.get(Calendar.MINUTE);

                    views.setTextViewText(R.id.city, String.format("%s - %s", city, uf));
                    views.setTextViewText(R.id.shortPhrase, shortPhrase);
                    views.setTextViewText(R.id.textNow, "Agora");
                    views.setTextViewText(R.id.temperatureNow,  String.format(" %s°", temperatureNow));
                    views.setTextViewText(R.id.forecast, String.format("%s° | %s°", min, max));
                    views.setTextViewText(R.id.updated, String.format("Atualizado: %s:%s", hours, minutes <= 9 ? "0" + minutes : minutes));

                    String night = "n";

                    if(hours >= 18 || hours < 6){
                        if (!(icon.equals("3") || icon.equals("5") || icon.equals("6") || icon.equals("7") || icon.equals("8"))) {
                            icon += night;
                        }
                    }

                    int imgResource = context.getResources().getIdentifier("icon_" + icon, "drawable", context.getPackageName());
                    views.setImageViewResource(R.id.icon, imgResource);

                    AppWidgetManager appWidgetManager = AppWidgetManager.getInstance(context);
                    appWidgetManager.updateAppWidget(widgetId, views);

                    // Register widget on firebase
                    mFirebaseAnalytics = FirebaseAnalytics.getInstance(context.getApplicationContext());
                    mFirebaseAnalytics.logEvent("ANDROID_WIDGET_UPDATE", null);
                }
            }
        }
    }

    static void updateAppWidget(Context context, AppWidgetManager appWidgetManager, int appWidgetId) {
        // Create Intent and call service
        Intent intent = new Intent(context.getApplicationContext(), UpdateWidgetService.class);
        intent.putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, appWidgetId);
        intent.putExtra("TEMPLATE", "COMMON");
        
        // Check device connection and GPS
        if(Utils.isNetworkEnabled(context)) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                context.startForegroundService(intent);
            } else {
                context.startService(intent);
            }
        }
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        SharedPreferences prefs = context.getSharedPreferences(Constants.SHARED_PREFERENCE_WIDGET_NAME, MODE_PRIVATE);
        for (int appWidgetId : appWidgetIds) {
            if(prefs.getString(String.valueOf(appWidgetId), null) != null) {
                updateAppWidget(context, appWidgetManager, appWidgetId);

                Intent intent = new Intent(context, MainActivity.class);
                PendingIntent pendingIntent = PendingIntent.getActivity(context, 0, intent, 0);
                RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.weather_widget);
                views.setOnClickPendingIntent(R.id.widget_frame, pendingIntent);
                appWidgetManager.updateAppWidget(appWidgetId, views);
            }
        }
    }

    @Override
    public void onEnabled(Context context) {}

    @Override
    public void onDisabled(Context context) {}

    @Override
    public void onDeleted(Context context, int[] appWidgetIds) {}
}