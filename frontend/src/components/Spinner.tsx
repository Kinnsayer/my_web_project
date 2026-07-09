import styles from './Spinner.module.css';

function Spinner({ text = 'Загрузка...' }: { text?: string }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.spinner} />
      <p>{text}</p>
    </div>
  );
}

export default Spinner;
