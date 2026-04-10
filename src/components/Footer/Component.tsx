import styles from "./Component.module.css";

type FooterProps = {
  backlogCount: number;
  finishedCount: number;
};

function Footer({ backlogCount, finishedCount }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.left}>
        <span>Active tasks: {backlogCount}</span>
        <span>Finished tasks: {finishedCount}</span>
      </div>

      <div className={styles.right}>
        Kanban board by Solntsev-A, {new Date().getFullYear()}
      </div>
    </footer>
  );
}

export default Footer;
