"use client";

import { MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getWhatsAppUrl, WHATSAPP_PREFILLED_MESSAGE } from "@/lib/whatsapp";
import type { VariantProps } from "class-variance-authority";

interface WhatsAppLinkProps
  extends Omit<React.ComponentPropsWithoutRef<"a">, "href">,
    VariantProps<typeof buttonVariants> {
  trackingLocation: string;
  message?: string;
  showIcon?: boolean;
}

export function WhatsAppLink({
  children,
  className,
  message = WHATSAPP_PREFILLED_MESSAGE,
  showIcon = true,
  size = "default",
  trackingLocation,
  variant = "default",
  ...props
}: WhatsAppLinkProps) {
  function handleClick() {
    console.log("[Lead] WhatsApp CTA clicked", {
      message,
      trackingLocation,
      timestamp: new Date().toISOString(),
    });
  }

  return (
    <a
      {...props}
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={cn(buttonVariants({ size, variant }), className)}
    >
      {showIcon ? <MessageCircle className="mr-2 h-4 w-4" /> : null}
      {children}
    </a>
  );
}
