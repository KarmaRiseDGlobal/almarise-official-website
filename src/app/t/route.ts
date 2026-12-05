import {
  createQrRedirectResponse,
  type QrRedirectConfig,
} from "@/lib/qr-redirect";

const HANGTAG_QR: QrRedirectConfig = {
  campaign: "hangtag",
  destinations: {
    en: "/",
    es: "/es",
  },
};

export function GET(request: Request): Response {
  return createQrRedirectResponse(request, HANGTAG_QR);
}

export function HEAD(request: Request): Response {
  return createQrRedirectResponse(request, HANGTAG_QR);
}
