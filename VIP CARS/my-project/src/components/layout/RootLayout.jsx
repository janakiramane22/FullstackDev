import { Outlet } from "react-router-dom";
import { Footer } from "./Footer";
import { Header } from "./Header";
import styles from "./RootLayout.module.css";

export function RootLayout() {
  return (
    <div className={styles.shell}>
      <Header />
      <main className={styles.main}>
        <div className="vip-container">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}
