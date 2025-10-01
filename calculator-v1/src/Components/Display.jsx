import styles from "./Display.module.css";

const Display = ({ value }) => {
  return (
    <input
      className={styles.display}
      type="text"
      value={value || "0"}  // shows 0 if empty
      readOnly
    />
  );
};

export default Display;


