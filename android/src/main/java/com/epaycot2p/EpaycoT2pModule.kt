package com.epaycot2p

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.ReadableMap
import com.facebook.react.modules.core.DeviceEventManagerModule

import co.epayco.t2psdk.manager.EpaycoT2PManager

class EpaycoT2pModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = "EpaycoT2p"

    private fun sendEvent(eventName: String, params: Any?) {
        reactApplicationContext
            .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            .emit(eventName, params)
    }

    // Requeridos por React Native para módulos que emiten eventos
    @ReactMethod
    fun addListener(eventName: String) { /* No-op */ }

    @ReactMethod
    fun removeListeners(count: Int) { /* No-op */ }

    @ReactMethod
    fun initSDK(jwtToken: String, env: String, simulatorMode: Boolean, promise: Promise) {
        try {
            val manager = EpaycoT2PManager.getInstance(reactApplicationContext.applicationContext)

            manager.initSDK(jwtToken, env, simulatorMode) { success, message ->
                val result = Arguments.createMap()
                result.putBoolean("success", success)
                result.putString("message", message)

                if (success) {
                    promise.resolve(result)
                } else {
                    promise.reject("INIT_ERROR", message)
                }
            }
        } catch (e: Exception) {
            promise.reject("CRASH", "Fallo instanciando T2PManager: ${e.message}")
        }
    }

    @ReactMethod
    fun startPayment(options: ReadableMap, promise: Promise) {
        val baseAmount = options.getString("baseAmount") ?: "0"
        val taxAmount = options.getString("taxAmount") ?: "0"
        val tipAmount = options.getString("tipAmount") ?: "0"
        val icoAmount = options.getString("icoAmount") ?: "0"
        val totalAmount = options.getString("totalAmount") ?: "0"
        val installments = if (options.hasKey("installments")) options.getInt("installments") else 1
        val accountType = options.getString("accountType") ?: "debit"
        val accountBankType = options.getString("accountBankType") ?: ""
        val percentageIva = options.getString("percentageIva") ?: "0"
        val percentageIco = options.getString("percentageIco") ?: "0"
        val percentageTip = options.getString("percentageTip") ?: "0"

        try {
            val manager = EpaycoT2PManager.getInstance(reactApplicationContext.applicationContext)

            manager.startPayment(
                baseAmount = baseAmount,
                taxAmount = taxAmount,
                tipAmount = tipAmount,
                icoAmount = icoAmount,
                totalAmount = totalAmount,
                installments = installments,
                accountType = accountType,
                accountBankType = accountBankType,
                percentageIva = percentageIva,
                percentageIco = percentageIco,
                percentageTip = percentageTip,
                onEvent = { eventMsg ->
                    sendEvent("onT2PEvent", eventMsg)
                },
                onResult = { success, finalMessage ->
                    val result = Arguments.createMap()
                    result.putBoolean("success", success)
                    result.putString("message", finalMessage)

                    if (success) {
                        promise.resolve(result)
                    } else {
                        promise.reject("PAYMENT_FAILED", finalMessage)
                    }
                }
            )
        } catch (e: Exception) {
            promise.reject("CRASH", "Excepción no manejada en orquestador de pago: ${e.message}")
        }
    }
}
