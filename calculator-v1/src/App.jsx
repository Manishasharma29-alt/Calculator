
import { useState } from "react";
import Display from "./Components/Display";
import ButtonsContainer from "./Components/ButtonsContainer";
import styles from "./App.module.css";

function App() {
  const [displayValue, setDisplayValue] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setDisplayValue("");
    } else if (value === "±") {
      setDisplayValue((prev) =>
        prev.startsWith("-") ? prev.slice(1) : prev ? "-" + prev : prev
      );
    } else if (value === "=") {
      try {
        // Replace operator symbols with JS equivalents
        const result = eval(
          displayValue
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-")
        );
        setDisplayValue(result.toString());
      } catch {
        setDisplayValue("Error");
      }
    } else if (value === "%") {
      setDisplayValue((prev) => (prev ? (parseFloat(prev) / 100).toString() : ""));
    } else {
      setDisplayValue((prev) => prev + value);
    }
  };

  return (
    <div className={styles.calculator}>
      <h1 className={styles.heading}>Calculator</h1>
      <Display value={displayValue} />
      <ButtonsContainer onButtonClick={handleClick} />
    </div>
  );
}

export default App;
