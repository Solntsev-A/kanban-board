import { useState } from "react";
import { HiUser, HiChevronDoubleUp, HiChevronDoubleDown } from "react-icons/hi";
import styles from "./Component.module.css";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const UserIcon = HiUser as any;
  const ArrowUp = HiChevronDoubleUp as any;
  const ArrowDown = HiChevronDoubleDown as any;

  return (
    <header className={styles.header}>
      <h1>Awesome Kanban Board</h1>

      <div className={styles.userMenu}>
        <div className={styles.userTrigger} onClick={() => setIsOpen(!isOpen)}>
          <div className={styles.avatar}>
            <UserIcon />
          </div>

          <span className={styles.arrow}>
            {isOpen ? <ArrowUp /> : <ArrowDown />}
          </span>
        </div>

        {isOpen && (
          <div className={styles.dropdown}>
            <div className={styles.dropdownItem}>Profile</div>
            <div className={styles.dropdownItem}>Log Out</div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
