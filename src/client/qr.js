import qrcode from 'qrcode-generator';
import { raw } from './ui.js';

// SVG kode QR (skalabel). Isi diberi escape oleh library; SVG yang dihasilkan aman disisipkan langsung.
export function qrSvg(text) {
  const qr = qrcode(0, 'M');
  qr.addData(String(text));
  qr.make();
  return raw(qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true }));
}
