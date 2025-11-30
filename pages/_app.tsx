import Wrapper from "@/layout/wrapper/wrapper";
import "@/styles/globals.css";
import { ThemeProvider } from "@emotion/react";
import { createTheme, CssBaseline } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { AppProps } from "next/app";
import { CookiesProvider } from "react-cookie";
import { Toaster } from "react-hot-toast";

const theme = createTheme({
  palette: {
    primary: {
      main: '#2e7d32',
    },
    secondary: {
      main: '#ff5722',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

const queryClient = new QueryClient();
export default function App({ Component, pageProps }: AppProps) {

  return (
    <QueryClientProvider client={queryClient}>
      <CookiesProvider defaultSetOptions={{ path: '/' }}>
      <ThemeProvider theme={theme}>
      <CssBaseline />
      <Wrapper>
      <Toaster position="top-right" reverseOrder={false} />
      <Component {...pageProps} />
      </Wrapper>
      </ThemeProvider>
      </CookiesProvider>
    </QueryClientProvider>
  );
}
