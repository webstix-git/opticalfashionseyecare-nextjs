import Script from "next/script";

interface GoogleTagProps {
  id?: string;
}

export default function GoogleTag({ id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID }: GoogleTagProps) {
  if (!id) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}
      </Script>
    </>
  );
}
