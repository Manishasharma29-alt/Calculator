import styles from "./ButtonsContainer.module.css";

const ButtonsContainer = ({ onButtonClick }) => {  
  const buttons = [
    'C', '±', '%', '÷',
    '7', '8', '9', '×',     
    '4', '5', '6', '−',
    '1', '2', '3', '+',
    '0', '.', '='
  ];  

  return (
    <div className={styles.buttonsContainer}>
      {buttons.map((button) => {
        let className = styles.button;
        if (['÷', '×', '−', '+', '='].includes(button)) className += ` ${styles.orange}`;
        if (button === '0') className += ` ${styles.zero}`;

        return (
          <button
            key={button}
            className={className}
            onClick={() => onButtonClick(button)}
          >
            {button}
          </button>
        );
      })}
    </div>
  );
};

export default ButtonsContainer;
