import type { Metadata } from "next";
import { Onest, Wix_Madefor_Display } from "next/font/google";
import { Header, Footer } from "@/widgets";
import { cn } from "@/shared/api/utils";
import { QueryProvider } from "@/shared/api/query-provider";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";

import "./globals.css";

export const metadata: Metadata = {
  title: "Баткенская бизнес-ассоциация",
  description: "Объединяем предпринимателей Баткенской области, защищаем их интересы и помогаем бизнесу расти",
  icons: {
    icon: '/icon.svg',
  },
};

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-onest",
});

const wixMadeforDisplay = Wix_Madefor_Display({
  subsets: ["latin", "cyrillic"],
  weight: ["400"],
  variable: "--font-wix-madefor-display",
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const messages = await getMessages();

  return (
    <html
      lang="ru"
      className={cn(
        "h-full antialiased",
        onest.variable,
        wixMadeforDisplay.variable
      )}
    >
      <body className="flex flex-col">
        <QueryProvider>
          <NextIntlClientProvider messages={messages}>
            <Header />
            {children}
            <Footer />
          </NextIntlClientProvider>
        </QueryProvider>
      </body>
    </html>
  );
}