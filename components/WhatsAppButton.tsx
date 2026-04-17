"use client";

import { WhatsAppLink } from "@/components/WhatsAppLink";

export function WhatsAppButton() {
  return (
    <WhatsAppLink
      trackingLocation="floating-whatsapp-button"
      size="icon-lg"
      showIcon={false}
      className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-lg transition-colors z-50"
      aria-label="Contact us on WhatsApp"
    >
      <span className="sr-only">Contact us on WhatsApp</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-6 w-6 fill-current"
      >
        <path d="M20.52 3.48A11.82 11.82 0 0 0 12.05 0C5.53 0 .24 5.29.24 11.81c0 2.08.54 4.11 1.57 5.89L0 24l6.46-1.69a11.77 11.77 0 0 0 5.59 1.43h.01c6.52 0 11.81-5.29 11.81-11.81 0-3.15-1.23-6.1-3.35-8.45ZM12.06 21.7h-.01a9.84 9.84 0 0 1-5.02-1.38l-.36-.21-3.84 1 1.02-3.74-.23-.38a9.77 9.77 0 0 1-1.51-5.18c0-5.4 4.4-9.8 9.82-9.8 2.62 0 5.09 1.02 6.94 2.88a9.74 9.74 0 0 1 2.87 6.94c0 5.4-4.4 9.8-9.79 9.8Zm5.37-7.35c-.29-.14-1.72-.85-1.98-.95-.27-.1-.46-.14-.65.14-.19.28-.75.95-.92 1.14-.17.19-.34.21-.63.07-.29-.14-1.22-.45-2.33-1.42-.86-.77-1.45-1.71-1.62-2-.17-.29-.02-.45.13-.59.13-.13.29-.34.44-.51.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.65-1.57-.89-2.15-.23-.56-.47-.48-.65-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 1-.99 2.43 0 1.43 1.04 2.81 1.18 3 .14.19 2.02 3.09 4.89 4.33.68.29 1.21.47 1.63.6.68.22 1.29.19 1.77.12.54-.08 1.72-.7 1.96-1.37.24-.67.24-1.24.17-1.37-.07-.12-.26-.19-.55-.33Z" />
      </svg>
    </WhatsAppLink>
  );
}