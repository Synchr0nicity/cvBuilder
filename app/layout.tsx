import type { Metadata } from "next";
import "./globals.css";
import { Provider } from "@/components/ui/provider";
import NavBar from "@/components/layout/NavBar";
import { Toaster } from "@/components/ui/toaster";
import "@fortawesome/fontawesome-free/css/all.min.css";
import GlobalModal from "@/components/globalModals/GlobalModal";
import InProgressBar from "@/components/layout/InProgressBar";
import { Box } from "@chakra-ui/react";

export const metadata: Metadata = {
  title: "CV Builder",
  description: "Create and manage resumes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* <head>
       <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
        />
      </head> */}
      <body suppressHydrationWarning>
        <Provider>
          <Box position="fixed" top="0" left="0" w="100%" zIndex={1000}>
            <InProgressBar />
            <NavBar />
          </Box>

          <main style={{ paddingTop: "113px" }}>{children}</main>
          <Toaster />
          <GlobalModal />
        </Provider>
      </body>
    </html>
  );
}
