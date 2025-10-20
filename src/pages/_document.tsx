import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0b1a3b" />
      </Head>
      <body style={{ background: "#f5f5f7", margin: 0 }}>
        <Main />
        <NextScript />

        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                navigator.serviceWorker.register('/sw.js')
                  .catch(err => console.log('SW registration failed', err));
              }
            `,
          }}
        />
      </body>
    </Html>
  );
}