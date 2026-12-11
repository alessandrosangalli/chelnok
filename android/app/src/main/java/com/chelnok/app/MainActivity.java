package com.chelnok.app;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

/** Registra o plugin do próprio app que instala o APK do auto-update. */
public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(ApkInstallerPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
