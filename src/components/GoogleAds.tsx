"use client";

import Script from "next/script";
import { useEffect } from "react";

const ADS_ID = "AW-867458941";
const WHATSAPP_CONVERSION = `${ADS_ID}/yVysCL74zbcZEP2-0Z0D`;

type Gtag = (...args: unknown[]) => void;

export function trackWhatsApp() {
  (window as unknown as { gtag?: Gtag }).gtag?.("event", "conversion", {
    send_to: WHATSAPP_CONVERSION,
  });
}

export default function GoogleAds() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if ((e.target as Element).closest?.('a[href*="wa.me"]')) trackWhatsApp();
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`} strategy="afterInteractive" />
      <Script id="google-ads" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
if (localStorage.getItem('acriludi_cookie_consent') === 'essential') {
  gtag('consent', 'default', {ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied', analytics_storage:'denied'});
}
gtag('js', new Date());
gtag('config', '${ADS_ID}');`}
      </Script>
    </>
  );
}
