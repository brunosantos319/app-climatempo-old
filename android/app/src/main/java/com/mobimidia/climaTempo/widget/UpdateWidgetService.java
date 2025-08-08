package com.mobimidia.climaTempo.widget;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.Service;
import android.appwidget.AppWidgetManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.res.Resources;
import android.graphics.Color;
import android.location.Location;
import android.location.LocationManager;
import android.os.AsyncTask;
import android.os.Build;
import android.os.IBinder;
import android.util.Log;
import android.widget.RemoteViews;
import android.widget.Toast;

import androidx.annotation.Nullable;
import androidx.core.app.ActivityCompat;
import androidx.core.app.NotificationCompat;
import com.mobimidia.climaTempo.R;
import com.mobimidia.climaTempo.widget.common.WeatherWidget;
import com.mobimidia.climaTempo.widget.small.SmallWidget;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.MalformedURLException;
import java.net.URL;

import static com.facebook.react.bridge.UiThreadUtil.runOnUiThread;

public class UpdateWidgetService extends Service {
    private RemoteViews views = null;
    private int widgetId = AppWidgetManager.INVALID_APPWIDGET_ID;
    private String template = null;

    @Override
    public void onCreate() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            String NOTIFICATION_CHANNEL_ID = Constants.NOTIFICATION_CHANNEL_ID;
            String channelName = Constants.SHARED_PREFERENCE_WIDGET_NAME;
            NotificationChannel chan = new NotificationChannel(NOTIFICATION_CHANNEL_ID, channelName, NotificationManager.IMPORTANCE_NONE);
            chan.setLightColor(Color.BLUE);
            chan.setLockscreenVisibility(Notification.VISIBILITY_PRIVATE);
            NotificationManager manager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            assert manager != null;
            manager.createNotificationChannel(chan);

            NotificationCompat.Builder notificationBuilder = new NotificationCompat.Builder(this, NOTIFICATION_CHANNEL_ID);
            Notification notification = notificationBuilder.setOngoing(true)
                    .setSmallIcon(R.mipmap.ic_launcher)
                    .setContentTitle("Atualizando dado de previsão")
                    .setPriority(NotificationManager.IMPORTANCE_MIN)
                    .setCategory(Notification.CATEGORY_SERVICE)
                    .build();
            startForeground(1, notification);
        }
    }

    // Get widget ID and update UI
    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        super.onStartCommand(intent, flags, startId);
        AppWidgetManager appWidgetManager = AppWidgetManager.getInstance(this.getApplicationContext());
        widgetId = intent.getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, AppWidgetManager.INVALID_APPWIDGET_ID);
        template = intent.getStringExtra("TEMPLATE");

        new WidgetContent().execute();

        return START_NOT_STICKY;
    }

    @Nullable
    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    public class ShowToast implements Runnable {
        private String text;

        public ShowToast(String _text) {
            this.text = _text;
        }

        public void run() {
            Toast.makeText(getApplicationContext(), this.text, Toast.LENGTH_LONG).show();
        }
    }

    private class WidgetContent extends AsyncTask<Integer, Void, JSONObject> {
        @Override
        protected JSONObject doInBackground(Integer... params) {
            URL url = null;
            StringBuffer response = new StringBuffer();
            HttpURLConnection conn = null;

            double longitude = 0;
            double latitude = 0;

            try {
                LocationManager lm = (LocationManager) getApplicationContext().getSystemService(Context.LOCATION_SERVICE);
                if (ActivityCompat.checkSelfPermission(getApplicationContext(), android.Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED) {
                    ShowToast runnable = new ShowToast(Resources.getSystem().getString(R.string.widget_without_permission));
                    runOnUiThread(runnable);
                }

                Location locationGPS = lm.getLastKnownLocation(LocationManager.GPS_PROVIDER);
                Location locationPassive = lm.getLastKnownLocation(LocationManager.PASSIVE_PROVIDER);
                Location locationNet = lm.getLastKnownLocation(LocationManager.NETWORK_PROVIDER);

                if(locationGPS != null) {
                    longitude = locationGPS.getLongitude();
                    latitude = locationGPS.getLatitude();
                } else if(locationNet != null) {
                    longitude = locationNet.getLongitude();
                    latitude = locationNet.getLatitude();
                } else if(locationPassive != null) {
                    longitude = locationPassive.getLongitude();
                    latitude = locationPassive.getLatitude();
                } else {
                    SharedPreferences prefs = getSharedPreferences(Constants.SHARED_PREFERENCE_WIDGET_NAME, MODE_PRIVATE);
                    if(prefs.getString("latitude", null) != null) {
                        latitude = Double.parseDouble(prefs.getString("latitude", "0"));
                        longitude = Double.parseDouble(prefs.getString("longitude", "0"));
                    } else {
                        ShowToast runnable = new ShowToast(Resources.getSystem().getString(R.string.widget_location_fail));
                        runOnUiThread(runnable);
                    }
                }

                if(latitude != 0 && longitude != 0) {
                    SharedPreferences.Editor editor = getSharedPreferences(Constants.SHARED_PREFERENCE_WIDGET_NAME, MODE_PRIVATE).edit();
                    editor.putString("latitude", Double.toString(latitude));
                    editor.putString("longitude", Double.toString(longitude));
                    editor.apply();
                }

                String str = String.format("https://ms-gateway.climatempo.com.br/services?query={weather:getWeatherTodayWidget(coordinates:{latitude:%s,longitude:%s}){data{locale{name,uf},weather{temperature{max,min,now},textIcon{text{reducedPhrase},icon{day}},thermalSensation{thermalSensation}}}}}", latitude, longitude);
                url = new URL(str);

                conn = (HttpURLConnection) url.openConnection();
                conn.setDoOutput(false);
                conn.setDoInput(true);
                conn.setUseCaches(false);

                conn.setRequestMethod("GET");
                conn.setRequestProperty("Content-Type", "application/x-www-form-urlencoded;charset=UTF-8");

                // Handle server response
                int status = conn.getResponseCode();
                if (status != 200) {
                    Log.e("Climatempo Widget", "Post failed with error code " + status);
                } else {
                    BufferedReader in = new BufferedReader(new InputStreamReader(conn.getInputStream()));
                    String inputLine;

                    while ((inputLine = in.readLine()) != null) {
                        response.append(inputLine);
                    }

                    in.close();
                }
            } catch (MalformedURLException e) {
                Log.e("Climatempo Widget", "Invalid url: " + e.toString());
            } catch (NullPointerException e) {
                Log.e("Climatempo Widget", "NullPointerException: " + e.toString());
            } catch (Exception e) {
                Log.e("Climatempo Widget", e.toString());
                return null;
            }

            // Close connection
            if (conn != null) {
                conn.disconnect();
            }

            String responseString = response.toString();

            try {
                JSONObject jsonObject = new JSONObject(responseString);
                return jsonObject
                        .getJSONObject("data")
                        .getJSONArray("weather")
                        .getJSONObject(0)
                        .getJSONArray("data")
                        .getJSONObject(0);
            } catch (Exception e) {
                Log.e("Climatempo Widget", e.toString());
            }

            return null;
        }

        // Add data from JSONObject to Bundle
        @Override
        protected void onPostExecute(JSONObject result) {
            try {
                // Select correctly template
                Intent intent = new Intent(getApplicationContext(), template.equals("COMMON") ? WeatherWidget.class : SmallWidget.class);
                intent.setAction(AppWidgetManager.ACTION_APPWIDGET_UPDATE);
                intent.putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, widgetId);

                JSONObject weather = result
                        .getJSONArray("weather")
                        .getJSONObject(0);

                intent.putExtra("city", result.getJSONObject("locale").getString("name"));
                intent.putExtra("icon", weather.getJSONObject("textIcon").getJSONObject("icon").getString("day"));
                intent.putExtra("shortPhrase", weather.getJSONObject("textIcon").getJSONObject("text").getString("reducedPhrase"));
                intent.putExtra("temperatureNow", weather.getJSONObject("temperature").getString("now"));
                intent.putExtra("thermalSensation", String.valueOf(Math.round(Double.parseDouble(weather.getJSONObject("thermalSensation").getString("thermalSensation")))));
                intent.putExtra("uf", result.getJSONObject("locale").getString("uf"));
                intent.putExtra("min", weather.getJSONObject("temperature").getString("min"));
                intent.putExtra("max", weather.getJSONObject("temperature").getString("max"));

                sendBroadcast(intent);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    stopForeground(true);
                    stopSelf();
                }
            } catch (Exception e) {
                Log.e("Climatempo Widget", e.toString());
            }
        }
    }

    @Override
    public void onDestroy() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            stopForeground(true);
            stopSelf();
        }
    }
}
