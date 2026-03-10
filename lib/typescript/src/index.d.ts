import { NativeEventEmitter } from 'react-native';
export declare const EpaycoT2pEventEmitter: NativeEventEmitter;
export interface PaymentOptions {
    /** Monto base (string, ej: "50000") */
    baseAmount: string;
    /** IVA (string, ej: "9500") */
    taxAmount: string;
    /** Propina (string, ej: "0") */
    tipAmount: string;
    /** ICO (string, ej: "0") */
    icoAmount?: string;
    /** Total = base + iva + ico + tip (string, ej: "59500") */
    totalAmount: string;
    /** Número de cuotas (default 1) */
    installments?: number;
    /** "credit" o "debit" */
    accountType?: 'credit' | 'debit';
    /** Subtipo de cuenta bancaria */
    accountBankType?: string;
    /** Porcentaje IVA como string (ej: "19") */
    percentageIva?: string;
    /** Porcentaje ICO como string */
    percentageIco?: string;
    /** Porcentaje propina como string */
    percentageTip?: string;
}
export interface PaymentResult {
    success: boolean;
    message: string;
}
/** Eventos emitidos durante el proceso de cobro */
export type T2PEventName = 'GETTING_KEYS' | 'PROCESSING' | 'NFC_WAITING' | 'NFC_READING' | 'FINALIZING';
/**
 * Inicializa el SDK T2P de forma transparente.
 * Obtiene la configuración del backend y prepara el hardware NFC.
 *
 * @param jwtToken Token JWT del usuario autenticado.
 * @param env Entorno: 'DEV', 'CERT' o 'PROD'.
 * @param simulatorMode Habilitar simulador NFC para pruebas (default: false).
 */
export declare function initSDK(jwtToken: string, env: 'DEV' | 'CERT' | 'PROD', simulatorMode?: boolean): Promise<PaymentResult>;
/**
 * Ejecuta el cobro T2P completo:
 * cifrado → processTransaction → lectura NFC → finalizeTransaction
 *
 * Emite eventos via EpaycoT2pEventEmitter('onT2PEvent') durante el proceso.
 */
export declare function startPayment(options: PaymentOptions): Promise<PaymentResult>;
//# sourceMappingURL=index.d.ts.map