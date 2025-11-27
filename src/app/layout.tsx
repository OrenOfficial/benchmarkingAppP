import type { Metadata } from "next";
import { Inter, Lato } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import TrpcProvider from "@/lib/trpc/Provider";
import { cookies } from "next/headers";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });
const lato = Lato({
	subsets: ["latin"],
	weight: ["100", "300", "400", "700", "900"],
	preload: true,
	display: "swap",
});
export const metadata: Metadata = {
	title: "Benchmarking",
	description: "Benchmarking - by Oren",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning={true}>
			<body suppressHydrationWarning={true} className={lato.className}>
				<ThemeProvider
					attribute="class"
					defaultTheme="light"
					enableSystem
					disableTransitionOnChange
				>
					<TrpcProvider cookies={cookies().toString()}>
						<Navbar />
						{children}
					</TrpcProvider>
					<Toaster richColors />
				</ThemeProvider>
			</body>
		</html>
	);
}
