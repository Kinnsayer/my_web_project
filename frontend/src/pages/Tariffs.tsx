import { useState, useEffect } from 'react';
import { tariffApi } from '../api/tariffs';
import type { TariffBasket } from '../types';
import Tooltip from '../components/Tooltip';
import styles from './Tariffs.module.css';

const CRITERIA: { key: string; label: string; tooltip: Record<string, string> }[] = [
  {
    key: 'pricePerKwh',
    label: 'Цена за кВт⋅ч',
    tooltip: {
      spokoystvie: 'Фиксированная ставка 5,20 ₽/кВт⋅ч — не меняется при скачках биржи',
      ekonomist: 'Плавающая ставка от 4,10 ₽/кВт⋅ч — зависит от биржевых котировок',
      zeleniy: 'Ставка 6,00 ₽/кВт⋅ч включает «зелёный» сбор на развитие ВИЭ',
    },
  },
  {
    key: 'monthlyFee',
    label: 'Абонентская плата',
    tooltip: {
      spokoystvie: '300 ₽/мес — фиксированная плата за обслуживание корзины',
      ekonomist: '150 ₽/мес — минимальная абонентская плата',
      zeleniy: '200 ₽/мес — включает поддержку инфраструктуры ВИЭ',
    },
  },
  {
    key: 'protection',
    label: 'Защита от скачков цен',
    tooltip: {
      spokoystvie: 'Полная защита: ваш платёж никогда не превысит 3100 ₽, даже если биржа взлетит',
      ekonomist: 'Без защиты: цена напрямую зависит от биржи. Можно экономить, но есть риск роста',
      zeleniy: 'Частичная защита: базовая ставка зафиксирована, но «зелёный» сбор может меняться',
    },
  },
  {
    key: 'exchange',
    label: 'Привязка к бирже',
    tooltip: {
      spokoystvie: 'Не привязан — цена стабильна и предсказуема',
      ekonomist: 'Полная привязка — почасовая цена следует за биржей. Выгодно при ночном потреблении',
      zeleniy: 'Частичная привязка — базовая ставка фиксирована',
    },
  },
  {
    key: 'eco',
    label: 'Экологичность',
    tooltip: {
      spokoystvie: 'Стандартный энергомикс (ТЭС, АЭС, ГЭС)',
      ekonomist: 'Стандартный энергомикс (ТЭС, АЭС, ГЭС)',
      zeleniy: '100% возобновляемые источники: ветер и солнце. Ваш вклад в экологию',
    },
  },
  {
    key: 'change',
    label: 'Смена тарифа',
    tooltip: {
      spokoystvie: 'Раз в полгода — подходит тем, кто не планирует часто менять условия',
      ekonomist: 'Раз в месяц — максимальная гибкость для активных пользователей',
      zeleniy: 'Раз в квартал — баланс между стабильностью и свободой выбора',
    },
  },
];

function Tariffs() {
  const [tariffs, setTariffs] = useState<TariffBasket[]>([]);

  useEffect(() => {
    tariffApi.getAll().then(setTariffs).catch(() => {});
  }, []);

  return (
    <div className={styles.root}>
      <h1 className={styles.heading}>
        Сравните тарифные корзины и выберите подходящую
      </h1>

      {tariffs.length > 0 && (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Критерий</th>
                {tariffs.map((t) => (
                  <th key={t.id} id={t.slug}>
                    <span className={styles.badge}>
                      {t.slug === 'spokoystvie' && '🛡️'}
                      {t.slug === 'ekonomist' && '📊'}
                      {t.slug === 'zeleniy' && '🌿'}{' '}
                      {t.name}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CRITERIA.map((c) => (
                <tr key={c.key}>
                  <td className={styles.criterion}>{c.label}</td>
                  {tariffs.map((t) => (
                    <td key={t.id}>
                      <Tooltip text={c.tooltip[t.slug] ?? ''}>
                        {c.key === 'pricePerKwh' && `${t.pricePerKwh} ₽`}
                        {c.key === 'monthlyFee' && `${t.monthlyFee} ₽/мес`}
                        {c.key !== 'pricePerKwh' &&
                          c.key !== 'monthlyFee' &&
                          t.features?.[c.key]}
                      </Tooltip>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td></td>
                {tariffs.map((t) => (
                  <td key={t.id}>
                    <a
                      href={`/register?tariff=${t.slug}`}
                      className={styles.activateBtn}
                    >
                      Активировать
                    </a>
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  );
}

export default Tariffs;
