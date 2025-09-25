import Sidebar from "@/components/layouts/Sidebar/Sidebar";
import Header from "@/components/layouts/Header/Header";
import styles from "./layout.module.scss";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className={styles.header}>
          <Header />
        </div>
        <div className={styles.sidebar}>
          <Sidebar />
        </div>
        <main className={styles.main}>
          {children}
        </main>
      </body>
    </html>
  );
}
