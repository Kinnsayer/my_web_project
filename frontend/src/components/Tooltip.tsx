import { useState } from 'react';
import styles from './Tooltip.module.css';

interface Props {
  text: string;
  children: React.ReactNode;
}

function Tooltip({ text, children }: Props) {
  const [show, setShow] = useState(false);

  return (
    <span
      className={styles.tooltip}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      {show && <span className={styles.bubble}>{text}</span>}
    </span>
  );
}

export default Tooltip;
