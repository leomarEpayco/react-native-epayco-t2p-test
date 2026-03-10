import { NativeModules, NativeEventEmitter } from 'react-native';

const LINKING_ERROR =
  `The package 'react-native-epayco-t2p' doesn't seem to be linked. Make sure: \n\n` +
  '- You rebuilt the app after installing the package\n' +
  '- You are not using Expo Go\n';

const EpaycoT2p = NativeModules.EpaycoT2p
  ? NativeModules.EpaycoT2p
  : new Proxy(
      {},
      {
        get() {
          throw new Error(LINKING_ERROR);
        },
      }
    );

export const EpaycoT2pEventEmitter = new NativeEventEmitter(EpaycoT2p);

// ─── INTERFACES ──────────────────────────────────────────────────────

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
export type T2PEventName =
  | 'GETTING_KEYS'
  | 'PROCESSING'
  | 'NFC_WAITING'
  | 'NFC_READING'
  | 'FINALIZING';

// ─── API PÚBLICA ─────────────────────────────────────────────────────

/**
 * Inicializa el SDK T2P de forma transparente.
 * Obtiene la configuración del backend y prepara el hardware NFC.
 *
 * @param jwtToken Token JWT del usuario autenticado.
 * @param env Entorno: 'DEV', 'CERT' o 'PROD'.
 * @param simulatorMode Habilitar simulador NFC para pruebas (default: false).
 */
export function initSDK(
  jwtToken: string,
  env: 'DEV' | 'CERT' | 'PROD',
  simulatorMode: boolean = false
): Promise<PaymentResult> {
  return EpaycoT2p.initSDK(jwtToken, env, simulatorMode);
}

/**
 * Ejecuta el cobro T2P completo:
 * cifrado → processTransaction → lectura NFC → finalizeTransaction
 *
 * Emite eventos via EpaycoT2pEventEmitter('onT2PEvent') durante el proceso.
 */
export function startPayment(options: PaymentOptions): Promise<PaymentResult> {
  return EpaycoT2p.startPayment({
    baseAmount: options.baseAmount,
    taxAmount: options.taxAmount,
    tipAmount: options.tipAmount,
    icoAmount: options.icoAmount ?? '0',
    totalAmount: options.totalAmount,
    installments: options.installments ?? 1,
    accountType: options.accountType ?? 'debit',
    accountBankType: options.accountBankType ?? '',
    percentageIva: options.percentageIva ?? '0',
    percentageIco: options.percentageIco ?? '0',
    percentageTip: options.percentageTip ?? '0',
  });
}
