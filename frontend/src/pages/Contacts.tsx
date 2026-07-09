import { useState, type FormEvent } from "react";
import { contactApi } from "../api/knowledge";
import styles from "./Contacts.module.css";

function Contacts() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await contactApi.sendFeedback({ subject, message, email });
      setMsg(
        "Сообщение отправлено. Ответ придёт на почту в течение 1-2 рабочих дней.",
      );
      setSubject("");
      setMessage("");
    } catch {
      setMsg(
        "Ошибка отправки. Попробуйте позже или позвоните на горячую линию.",
      );
    }
  };

  return (
    <div className={styles.root}>
      {/* Телефон */}
      <div className={styles.phoneBlock}>
        <p className={styles.phoneLabel}>Горячая линия</p>
        <a href="tel:88003506767" className={styles.phone}>
          8-800-350-67-67
        </a>
        <p className={styles.hours}>
          Работаем: Пн–Пт с 08:00 до 20:00, Сб с 09:00 до 17:00
        </p>
      </div>

      {/* Карта */}
      <div className={styles.mapBlock}>
        <h2>Офисы обслуживания</h2>
        <div className={styles.mapPlaceholder}>
          <iframe
            title="Карта офисов"
            src="https://yandex.ru/map-widget/v1/?ll=39.2003%2C51.6608&z=12&pt=39.20,51.66,pm2rdm"
            width="100%"
            height="340"
            frameBorder="0"
            style={{ borderRadius: "var(--radius-lg)" }}
          />
        </div>
      </div>

      {/* Форма обратной связи */}
      <div className={styles.formBlock}>
        <h2>Напишите нам</h2>
        <p className={styles.formHint}>
          Для несрочных вопросов. Ответ придёт на почту в течение 1-2 рабочих
          дней.
        </p>

        {msg && (
          <div
            className={
              msg.includes("отправлено") ? styles.success : styles.error
            }
          >
            {msg}
          </div>
        )}

        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.label}>
            Тема обращения
            <select
              className={styles.input}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            >
              <option value="">Выберите тему</option>
              <option>Подключение</option>
              <option>Смена тарифа</option>
              <option>Оплата и счета</option>
              <option>Передача показаний</option>
              <option>Работа личного кабинета</option>
              <option>Другое</option>
            </select>
          </label>
          <label className={styles.label}>
            Ваш email для ответа
            <input
              className={styles.input}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="ivan@example.com"
            />
          </label>
          <label className={styles.label}>
            Сообщение
            <textarea
              className={styles.textarea}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={5}
              placeholder="Опишите ваш вопрос..."
            />
          </label>
          <button className={styles.btn}>Отправить</button>
        </form>
      </div>
    </div>
  );
}

export default Contacts;
