import "./globals.css";
import "@arcgis/core/assets/esri/themes/light/main.css";
import TabsNav from "@/app/components/TabsNav";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <TabsNav />
        {children}
      </body>
    </html>
  );
}