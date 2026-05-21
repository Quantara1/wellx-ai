export const metadata = {
  title: "WellX AI",
  description: "Next generation global AI systems",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
