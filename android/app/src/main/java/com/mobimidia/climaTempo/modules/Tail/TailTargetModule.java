package com.mobimidia.climaTempo.modules.Tail;

import android.os.Build;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

import digital.tail.sdk.tail_mobile_sdk.TailDMP;
import digital.tail.sdk.tail_mobile_sdk.exception.TailDMPException;

public class TailTargetModule extends ReactContextBaseJavaModule {

    /**
     * Module name
     */
    private final String NAME = "TailTargetModule";

    /**
     * Application context
     */
    private ReactApplicationContext context = null;

    /**
     * Constructor
     * @param reactContext
     */
    public TailTargetModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.context = reactContext;
    }

    /**
     * Initializer
     * @param email
     * @param debug
     */
    @ReactMethod
    public void init (@Nullable String email, @Nullable Boolean debug) {
        if (email != null) {
            try {
                TailDMP.initialize(this.context);
                TailDMP.getInstance().generateUserHashFromEmail(email);
                TailDMP.getInstance().setOptin(true);

                int intervalToCollectData = 15;
                int intervalToSendData = 120;

                TailDMP.getInstance().enableSandbox(debug);
                TailDMP.getInstance().setIntervalToExecuteJob(intervalToCollectData,intervalToSendData);

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                    TailDMP.getInstance().startJob();
                }else{
                    TailDMP.getInstance().sendData("");
                }

                Log.i("TAIL-SDK", "TAIL TARGET SDK INITIALIZED WITH SUCCESS");

            } catch (TailDMPException e) {
                if (debug) {
                    e.printStackTrace();
                } else {
                    Log.i("TAIL-SDK", "FAIL TO START TAIL TARGET SDK");
                }
            }
        } else {
            Log.w("TAIL-SDK", "====== FOR START TAIL TARGET SDK IS NECESSARY PROVIDE AN EMAIL ======");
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
