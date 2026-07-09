import { useState, useEffect, type FormEvent } from 'react';
import { meterApi } from '../api/dashboard';
import type { MeterReadingDto } from '../types';
import styles from './MeterReadings.module.css';

function MeterReadings() {
  const [value, setValue] = useState('');
  const [lastReading, setLastReading] = useState<MeterReadingDto | null>(null);
  const [history, setHistory] = useState<MeterReadingDto[]>([]);
  const [msg, setMsg] = useState('');

  const load = () => {
    meterApi.getLast().then(setLastReading).catch(() => {});
    meterApi.getHistory().then(setHistory).catch(() => {});
  };

  useEffect(load, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const num = parseFloat(value);
    if (!num || num <= 0) return;
    try {
      await meterApi.submit({ value: num });
      setValue('');
      setMsg('Показания успешно переданы');
      load();
    } catch {
      setMsg('Ошибка при передаче показаний');
    }
  };

  return (
    <div className={styles.root}>
      <h2>Передача показаний</h2>

      {msg && (
        <div className={msg.includes('успешно') ? styles.success : styles.error}>
          {msg}
        </div>
      )}

      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label}>
          Текущие показания счётчика
          <input
            type="number"
            className={styles.input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Например, 15230"
            required
            step="0.01"
          />
        </label>
        <button className={styles.btn} type="submit">
          Отправить показания
        </button>
      </form>

      {lastReading && (
        <div className={styles.last}>
          Последняя передача: <strong>{lastReading.value}</strong> —{' '}
          {new Date(lastReading.submittedAt).toLocaleDateString('ru-RU', {
            day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
          })}
        </div>
      )}

      {history.length > 1 && (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Дата</th>
              <th>Показания</th>
            </tr>
          </thead>
          <tbody>
            {history.map((r) => (
              <tr key={r.id}>
                <td>{new Date(r.submittedAt).toLocaleDateString('ru-RU')}</td>
                <td>{r.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default MeterReadings;
