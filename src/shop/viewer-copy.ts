import type { Locale } from "@/i18n/config";

/** Labels of the 3D / augmented reality viewer (components/shop/model-viewer.tsx). */
export type ViewerCopy = {
  zoomIn: string;
  zoomOut: string;
  fullscreen: string;
  picture: string;
  ar: string;
  hint: string;
  error: string;
  arFailed: string;
  qrTitle: string;
  qrBody: string;
  qrAlt: string;
};

export const viewerCopy: Record<Locale, ViewerCopy> = {
  es: {
    zoomIn: "Acercar",
    zoomOut: "Alejar",
    fullscreen: "Pantalla completa",
    picture: "Guardar imagen",
    ar: "Verlo en mi espacio",
    hint: "Arrastra para girar el roll-up. Mide 85 × 200 cm y en realidad aumentada aparece a tamaño real.",
    error: "No se ha podido cargar el modelo 3D. Recarga la página para intentarlo de nuevo.",
    arFailed: "No se ha podido abrir la realidad aumentada en este dispositivo. Puedes seguir viendo el modelo en 3D.",
    qrTitle: "Colócalo en tu local",
    qrBody: "Escanea el código con el móvil, abre la página y toca «Verlo en mi espacio». Necesitas un móvil compatible con realidad aumentada.",
    qrAlt: "Código QR para abrir esta página en el móvil",
  },
  en: {
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    fullscreen: "Full screen",
    picture: "Save picture",
    ar: "View in my space",
    hint: "Drag to turn the roll-up banner. It measures 85 × 200 cm and appears at real size in augmented reality.",
    error: "The 3D model could not be loaded. Reload the page to try again.",
    arFailed: "Augmented reality could not be opened on this device. You can still explore the model in 3D.",
    qrTitle: "Place it in your premises",
    qrBody: "Scan the code with your phone, open the page and tap “View in my space”. You need a phone that supports augmented reality.",
    qrAlt: "QR code to open this page on your phone",
  },
  de: {
    zoomIn: "Vergrößern",
    zoomOut: "Verkleinern",
    fullscreen: "Vollbild",
    picture: "Bild speichern",
    ar: "In meinem Raum ansehen",
    hint: "Ziehen Sie, um das Roll-up zu drehen. Es misst 85 × 200 cm und erscheint in Augmented Reality in Originalgröße.",
    error: "Das 3D-Modell konnte nicht geladen werden. Laden Sie die Seite neu, um es noch einmal zu versuchen.",
    arFailed: "Augmented Reality konnte auf diesem Gerät nicht geöffnet werden. Sie können das Modell weiterhin in 3D ansehen.",
    qrTitle: "In Ihren Räumen aufstellen",
    qrBody: "Scannen Sie den Code mit dem Smartphone, öffnen Sie die Seite und tippen Sie auf „In meinem Raum ansehen“. Sie benötigen ein Smartphone, das Augmented Reality unterstützt.",
    qrAlt: "QR-Code, um diese Seite auf dem Smartphone zu öffnen",
  },
};
