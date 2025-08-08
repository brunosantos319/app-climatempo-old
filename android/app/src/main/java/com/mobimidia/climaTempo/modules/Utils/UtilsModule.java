package com.mobimidia.climaTempo.modules.Utils;

import android.app.Activity;
import android.os.Build;
import android.util.DisplayMetrics;
import android.view.Display;
import android.view.KeyCharacterMap;
import android.view.KeyEvent;
import android.view.ViewConfiguration;
import android.view.WindowManager;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;

import java.util.HashMap;
import java.util.Map;

public class UtilsModule extends ReactContextBaseJavaModule {
    /**
     * Module name
     */
    private static final String name = "Utils";

    /**
     * Application context
     */
    private ReactApplicationContext context = null;

    /**
     * Constructor
     * @param context
     */
    public UtilsModule(ReactApplicationContext context) {
        super(context);
        this.context = context;
    }

    /**
     * Check if device has software keys
     */
    private boolean hasSoftKeys() {
        boolean hasSoftwareKeys;

        Activity activity = getCurrentActivity();

        if (activity == null) {
            return true;
        }

        WindowManager window = getCurrentActivity().getWindowManager();

        if(window != null && Build.VERSION.SDK_INT >= Build.VERSION_CODES.JELLY_BEAN_MR1){
            Display d = getCurrentActivity().getWindowManager().getDefaultDisplay();

            DisplayMetrics realDisplayMetrics = new DisplayMetrics();
            d.getRealMetrics(realDisplayMetrics);

            int realHeight = realDisplayMetrics.heightPixels;
            int realWidth = realDisplayMetrics.widthPixels;

            DisplayMetrics displayMetrics = new DisplayMetrics();
            d.getMetrics(displayMetrics);

            int displayHeight = displayMetrics.heightPixels;
            int displayWidth = displayMetrics.widthPixels;

            hasSoftwareKeys =  (realWidth - displayWidth) > 0 || (realHeight - displayHeight) > 0;
        } else {
            boolean hasMenuKey = ViewConfiguration.get(this.context).hasPermanentMenuKey();
            boolean hasBackKey = KeyCharacterMap.deviceHasKey(KeyEvent.KEYCODE_BACK);
            hasSoftwareKeys = !hasMenuKey && !hasBackKey;
        }

        return hasSoftwareKeys;
    }

    /**
     * Get device software keys height
     */
    private int getSoftButtonsHeight() {
        Activity activity = getCurrentActivity();

        if (activity == null) {
            return 0;
        }

        WindowManager window = getCurrentActivity().getWindowManager();

        if(window != null && Build.VERSION.SDK_INT >= Build.VERSION_CODES.JELLY_BEAN_MR1) {
            Display d = getCurrentActivity().getWindowManager().getDefaultDisplay();

            DisplayMetrics realDisplayMetrics = new DisplayMetrics();
            d.getRealMetrics(realDisplayMetrics);

            int realHeight = realDisplayMetrics.heightPixels;

            DisplayMetrics displayMetrics = new DisplayMetrics();
            d.getMetrics(displayMetrics);

            int displayHeight = displayMetrics.heightPixels;

            if (realHeight > displayHeight) {
                return realHeight - displayHeight;
            } else {
                return 0;
            }
        }

        return 0;
    }

    /**
     * Get info about device
     */
    public Map<String, Object> getConstants() {
        Map<String, Object> constants = new HashMap<>();
        constants.put("hasSoftKeys", hasSoftKeys());
        constants.put("softKeysHeight", getSoftButtonsHeight());

        return constants;
    }

    @NonNull
    @Override
    public String getName() {
        return name;
    }
}
