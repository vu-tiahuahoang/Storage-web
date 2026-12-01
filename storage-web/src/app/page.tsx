import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className="styles.header">
          <h1>
            Quản lý tài sản
          </h1>
        </div>
      </main>
    </div>
  );
}
