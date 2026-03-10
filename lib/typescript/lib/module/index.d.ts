/** Eventos emitidos durante el proceso de cobro */
/**
 * Inicializa el SDK T2P de forma transparente.
 * Obtiene la configuración del backend y prepara el hardware NFC.
 *
 * @param jwtToken Token JWT del usuario autenticado.
 * @param env Entorno: 'DEV', 'CERT' o 'PROD'.
 * @param simulatorMode Habilitar simulador NFC para pruebas (default: false).
 */
export function initSDK(jwtToken: any, env: any, simulatorMode?: boolean): any;
/**
 * Ejecuta el cobro T2P completo:
 * cifrado → processTransaction → lectura NFC → finalizeTransaction
 *
 * Emite eventos via EpaycoT2pEventEmitter('onT2PEvent') durante el proceso.
 */
export function startPayment(options: any): any;
export const EpaycoT2pEventEmitter: NativeEventEmitter;
import { NativeEventEmitter } from 'react-native';
//# sourceMappingURL=index.d.ts.map