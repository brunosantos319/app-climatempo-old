package com.mobimidia.climaTempo.modules.Hands.AppBehavior;

import android.Manifest;
import android.content.pm.PackageManager;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.core.app.ActivityCompat;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.google.android.gms.common.ConnectionResult;
import com.google.android.gms.common.GoogleApiAvailability;

import java.util.Objects;

import br.com.hands.mdm.libs.android.appbehavior.MDMAppBehavior;
import br.com.hands.mdm.libs.android.core.MDMCore;
import br.com.hands.mdm.libs.android.geobehavior.MDMGeoBehavior;

public class AppBehaviorModule extends ReactContextBaseJavaModule {
    /**
     * Module name
     * */
    private final String NAME = "AppBehaviour";

    /**
     * Application context
     * */
    private ReactApplicationContext context = null;

    /**
     * Constructor
     * */
    public AppBehaviorModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.context = reactContext;
    }


    /**
     * Init MDMGeoBehavior
     * */
    @ReactMethod
    public void init() {
        if (!MDMAppBehavior.hasPermissionToRun(this.context) && !MDMAppBehavior.hasAskedPermission(this.context)) {
            MDMAppBehavior.askPermissionCustom(this.context.getCurrentActivity(),
                    "Permissão de acesso ao uso",
                    "Para aprimorar sua experiência com ofertas de produtos e serviços mais relevantes para o seu perfil, este aplicativo pode coletar dados do seu aparelho como recursos do dispositivo e aplicativos instalados.",
                    "Permitir",
                    "Negar",
                    "Saiba Mais",
                    "https://hands.com.br/politica-de-privacidade-de-dados.php");
            Log.i("HANDS:AppBehaviour", "STARTED");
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
