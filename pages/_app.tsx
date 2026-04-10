import type { AppProps } from "next/app";
import "../styles/globals.css";   // <-- this line is critical

export default function MyApp({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}