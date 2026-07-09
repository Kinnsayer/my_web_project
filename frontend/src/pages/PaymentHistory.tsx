import styles from './PaymentHistory.module.css';

const MOCK = [
  { id: 1, date: '05.07.2026', amount: 2850, status: 'Оплачен', method: 'Карта' },
  { id: 2, date: '05.06.2026', amount: 2720, status: 'Оплачен', method: 'СБП' },
  { id: 3, date: '05.05.2026', amount: 3100, status: 'Оплачен', method: 'Карта' },
];

function PaymentHistory() {
  return (
    <div className={styles.root}>
      <h2>История платежей</h2>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Дата</th>
            <th>Сумма</th>
            <th>Статус</th>
            <th>Способ</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {MOCK.map((p) => (
            <tr key={p.id}>
              <td>{p.date}</td>
              <td><strong>{p.amount} ₽</strong></td>
              <td>
                <span className={styles.status}>{p.status}</span>
              </td>
              <td>{p.method}</td>
              <td>
                <button className={styles.dlBtn}>PDF</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PaymentHistory;
