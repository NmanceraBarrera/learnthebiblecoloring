// Utilidad para el tracking del Pixel de Facebook
// Declaración del tipo para fbq
declare global {
  interface Window {
    fbq: (
      action: string,
      event: string,
      params?: Record<string, any>
    ) => void;
  }
}

/**
 * Inicializa el pixel de Facebook (ya está en index.html, pero esta función puede ser útil)
 */
export const initFacebookPixel = (pixelId: string) => {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("init", pixelId);
    window.fbq("track", "PageView");
  }
};

/**
 * Trackea un evento personalizado
 * @param eventName - Nombre del evento (ej: 'Purchase', 'Lead', 'AddToCart')
 * @param params - Parámetros adicionales del evento
 */
export const trackFacebookEvent = (
  eventName: string,
  params?: Record<string, any>
) => {
  if (typeof window !== "undefined" && window.fbq) {
    if (params) {
      window.fbq("track", eventName, params);
    } else {
      window.fbq("track", eventName);
    }
  }
};

/**
 * Eventos comunes predefinidos
 */
export const FacebookEvents = {
  // Rastrea cuando alguien hace clic en el botón de compra
  trackPurchase: (value?: number, currency: string = "USD") => {
    trackFacebookEvent("Purchase", {
      value: value,
      currency: currency,
    });
  },

  // Rastrea cuando alguien hace clic en un CTA
  trackLead: () => {
    trackFacebookEvent("Lead");
  },

  // Rastrea cuando alguien inicia el checkout
  trackInitiateCheckout: () => {
    trackFacebookEvent("InitiateCheckout");
  },

  // Rastrea cuando alguien completa el registro
  trackCompleteRegistration: () => {
    trackFacebookEvent("CompleteRegistration");
  },

  // Rastrea cuando alguien hace clic en un botón específico
  trackButtonClick: (buttonName: string) => {
    trackFacebookEvent("ButtonClick", {
      button_name: buttonName,
    });
  },

  // Rastrea cuando alguien ve contenido
  trackViewContent: (contentName?: string) => {
    trackFacebookEvent("ViewContent", {
      content_name: contentName,
    });
  },
};

