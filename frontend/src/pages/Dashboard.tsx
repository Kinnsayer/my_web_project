import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { dashboardApi } from "../api/dashboard";
import Spinner from "../components/Spinner";
import type { DashboardDto, ConsumptionPointDto } from "../types";
import styles from "./Dashboard.module.css";

function groupByDay(points: ConsumptionPointDto[]) {
  const map: Record<string, number> = {};
  points.forEach((p) => {
    const day = p.hour.slice(0, 10);
    map[day] = (map[day] || 0) + p.kwh;
  });
  return Object.entries(map).map(([day, kwh]) => ({
    day,
    kwh: +kwh.toFixed(2),
  }));
}

function Dashboard() {
  const [data, setData] = useState<DashboardDto | null>(null);

  useEffect(() => {
    dashboardApi
      .getDashboard()
      .then(setData)
      .catch(() => {});
  }, []);

  if (!data) return <Spinner text="Загружаем дашборд..." />;

  const t = data.currentTariff;
  const f = data.billForecast;
  const a = data.loadAnalysis;
  const dayData = groupByDay(data.consumptionLast7Days);

  return (
    <div className={styles.root}>
      <h2 className={styles.pageTitle}>Личный кабинет</h2>

      <div className={styles.grid}>
        {/* Виджет «Моя корзина» */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Моя корзина</h3>
          <div className={styles.basket}>
            <span className={styles.basketIcon}>
              {t.slug === "spokoystvie"
                ? "🛡️"
                : t.slug === "ekonomist"
                  ? "📊"
                  : "🌿"}
            </span>
            <div>
              <strong>{t.name}</strong>
              <p className={styles.muted}>
                {t.pricePerKwh} ₽/кВт⋅ч · {t.monthlyFee} ₽/мес
              </p>
            </div>
          </div>
          <a href="/tariffs" className={styles.link}>
            Сменить тариф →
          </a>
        </div>

        {/* Виджет «Прогноз счёта» */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Прогноз счёта</h3>
          <div className={styles.billAmount}>{f.projectedBill} ₽</div>
          <p className={styles.muted}>Прогноз до конца месяца</p>
          <div className={styles.miniChart}>
            <ResponsiveContainer width="100%" height={100}>
              <AreaChart data={dayData.map((d, i) => ({ ...d, i }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="i" hide />
                <Area
                  type="monotone"
                  dataKey="kwh"
                  stroke="#2563eb"
                  fill="#dbeafe"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Виджет «График нагрузки» */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>График нагрузки</h3>
          <div className={styles.miniChart}>
            <ResponsiveContainer width="100%" height={120}>
              <AreaChart data={dayData.map((d, i) => ({ ...d, i }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="i" hide />
                <Area
                  type="monotone"
                  dataKey="kwh"
                  stroke="#16a34a"
                  fill="#dcfce7"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <p className={styles.recommendation}>{a.recommendation}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
