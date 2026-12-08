import QRCode from "qrcode";

export interface QROptions {
  foregroundColor?: string;
  backgroundColor?: string;
  errorCorrection?: "L" | "M" | "Q" | "H";
  margin?: number;
  width?: number;
}

export async function generateQRPngBuffer(
  url: string,
  options: QROptions = {}
): Promise<Buffer> {
  return QRCode.toBuffer(url, {
    type: "png",
    width: options.width ?? 640,
    margin: options.margin ?? 2,
    errorCorrectionLevel: options.errorCorrection ?? "H",
    color: {
      dark: options.foregroundColor ?? "#09090B",
      light: options.backgroundColor ?? "#FFFFFF",
    },
  });
}

export async function generateQRDataUrl(
  url: string,
  options: QROptions = {}
): Promise<string> {
  return QRCode.toDataURL(url, {
    width: options.width ?? 512,
    margin: options.margin ?? 2,
    errorCorrectionLevel: options.errorCorrection ?? "H",
    color: {
      dark: options.foregroundColor ?? "#09090B",
      light: options.backgroundColor ?? "#FFFFFF",
    },
  });
}

export async function generateQRSvgString(
  url: string,
  options: QROptions = {}
): Promise<string> {
  return QRCode.toString(url, {
    type: "svg",
    margin: options.margin ?? 2,
    errorCorrectionLevel: options.errorCorrection ?? "H",
    color: {
      dark: options.foregroundColor ?? "#09090B",
      light: options.backgroundColor ?? "#FFFFFF",
    },
  });
}
