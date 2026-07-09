import { useState, useEffect, useCallback } from 'react';
import { tariffApi } from '../api/tariffs';
import type { TariffBasket } from '../types';
import styles from './Calculator.module.css';

function Calculator() {
  const [consumption, setConsumption] = useState('');
  const [desired, setDesired] = useState('');
  const [result, setResult] = useState<{
    name: string;
    min: number;
    max: number;
  } | null>(null);
  const [tariffs, setTariffs] = useState<TariffBasket[]>([]);

  useEffect(() => {
    tariffApi.getAll().then(setTariffs).catch(() => {});
  }, []);

  const recalc = useCallback(async () => {
    const kwh = parseFloat(consumption);
    if (!kwh || kwh <= 0) {
      setResult(null);
      return;
    }
    try {
      const res = await tariffApi.calculate({
        consumptionKwh: kwh,
        desiredPaymentRub: desired ? parseFloat(desired) : undefined,
      });
      setResult({
        name: res.recommendedBasket.name,
        min: res.estimatedBillMin,
        max: res.estimatedBillMax,
      });
    } catch {
      setResult(null);
    }
  }, [consumption, desired]);

  useEffect(() => {
    const timer = setTimeout(recalc, 400);
    return () => clearTimeout(timer);
  }, [recalc]);

  return (
    <section className={styles.root} id="calculator">
      <h2 className={styles.heading}>Калькулятор экономии</h2>
      <p className={styles.lead}>
        Введите ваше среднемесячное потребление — и мы подберём
        оптимальную тарифную корзину
      </p>

      <div className={styles.fields}>
        <label className={styles.field}>
          <span>Среднее потребление, кВт⋅ч</span>
          <input
            type="number"
            className={styles.input}
            placeholder="Например, 350"
            value={consumption}
            onChange={(e) => setConsumption(e.target.value)}
          />
        </label>
        <label className={styles.field}>
          <span>Желаемый платёж, ₽ (необязательно)</span>
          <input
            type="number"
            className={styles.input}
            placeholder="Например, 3000"
            value={desired}
            onChange={(e) => setDesired(e.target.value)}
          />
        </label>
      </div>

      {result && (
        <div className={styles.result}>
          Вам подходит корзина{' '}
          <strong>«{result.name}»</strong>, ваш счёт будет от{' '}
          <strong>{result.min} ₽</strong> до{' '}
          <strong>{result.max} ₽</strong>
        </div>
      )}

      {/* Карточки корзин */}
      {tariffs.length > 0 && (
        <div className={styles.cards}>
          {tariffs.map((t) => (
            <div key={t.id} className={styles.card}>
              <div className={styles.cardIcon}>
                {t.slug === 'spokoystvie' && '🛡️'}
                {t.slug === 'ekonomist' && '📊'}
                {t.slug === 'zeleniy' && '🌿'}
              </div>
              <h3 className={styles.cardName}>{t.name}</h3>
              <p className={styles.cardDesc}>{t.description}</p>
              <dl className={styles.cardParams}>
                <div>
                  <dt>Цена за кВт⋅ч</dt>
                  <dd>{t.pricePerKwh} ₽</dd>
                </div>
                <div>
                  <dt>Абонентская плата</dt>
                  <dd>{t.monthlyFee} ₽/мес</dd>
                </div>
              </dl>
              <div className={styles.cardActions}>
                <a href={`/tariffs#${t.slug}`} className={styles.cardBtn}>
                  Подробнее
                </a>
                <a
                  href={`/register?tariff=${t.slug}`}
                  className={styles.cardBtnPrimary}
                >
                  Подключить
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Calculator;
