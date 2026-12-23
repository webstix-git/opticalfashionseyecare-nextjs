interface GoogleTagProps {
  id?: string;
}

export default function GoogleTag({
  id = process.env.NEXT_PUBLIC_GTM_ID || process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
}: GoogleTagProps) {
  if (!id) return null;

  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
        }}
      />
    </>
  );
}
