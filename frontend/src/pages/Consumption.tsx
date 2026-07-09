import { useState, useEffect } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip as ReTooltip,
  ResponsiveContainer, CartesianGrid,
} from 'recharts';
import { consumptionApi } from '../api/dashboard';
import type { ConsumptionPointDto, BillForecastDto } from '../types';
import { dashboardApi } from '../api/dashboard';
import styles from './Consumption.module.css';

function Consumption() {
  const [period, setPeriod] = useState<'day' | 'week' | 'month'>('week');
  const [points, setPoints] = useState<ConsumptionPointDto[]>([]);
  const [forecast, setForecast] = useState<BillForecastDto | null>(null);

  useEffect(() => {
    consumptionApi.getData(period).then(setPoints).catch(() => {});
    dashboardApi.getDashboard().then((d) => setForecast(d.billForecast)).catch(() => {});
  }, [period]);

  const chartData = points.map((p) => ({
    time: p.hour.slice(11, 16),
    kwh: p.kwh,
    zone: p.priceZone,
    fill:
      p.priceZone === 'high' ? '#ef4444' :
      p.priceZone === 'low' ? '#16a34a' : '#f59e0b',
  }));

  return (
    <div className={styles.root}>
      <div className={styles.mainCol}>
        <h2>Потребление</h2>
        <div className={styles.tabs}>
          {(['day', 'week', 'month'] as const).map((p) => (
            <button
              key={p}
              className={period === p ? styles.tabActive : styles.tab}
              onClick={() => setPeriod(p)}
            >
              {p === 'day' ? 'День' : p === 'week' ? 'Неделя' : 'Месяц'}
            </button>
          ))}
        </div>
        <div className={styles.chart}>
          <ResponsiveContainer width="100%" height={340}>
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" fontSize={11} interval="preserveStartEnd" />
              <YAxis fontSize={11} />
              <ReTooltip />
              <Area type="monotone" dataKey="kwh" stroke="#2563eb" fill="#dbeafe" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className={styles.legend}>
          <span><i style={{ background: '#16a34a' }} /> Ночь (дешёвая)</span>
          <span><i style={{ background: '#f59e0b' }} /> День (средняя)</span>
          <span><i style={{ background: '#ef4444' }} /> Пик (дорогая)</span>
        </div>
      </div>

      {/* Боковой виджет «Прогноз счёта» */}
      {forecast && (
        <aside className={styles.sideWidget}>
          <h3>Прогноз счёта</h3>
          <div className={styles.bigNumber}>{forecast.projectedBill} ₽</div>
          <p>до конца месяца</p>
          <div className={styles.divider} />
          <p className={styles.muted}>Текущий: {forecast.currentBill} ₽ за 7 дней</p>
        </aside>
      )}
    </div>
  );
}

export default Consumption;
