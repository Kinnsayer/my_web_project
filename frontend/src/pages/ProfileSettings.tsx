import { useState, type FormEvent } from 'react';
import { useAuthStore } from '../store/authStore';
import { userApi } from '../api/auth';
import styles from './ProfileSettings.module.css';

function ProfileSettings() {
  const user = useAuthStore((s) => s.user);
  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [address, setAddress] = useState(user?.address ?? '');
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await userApi.updateMe({ fullName, phone, address });
      setMsg('Профиль обновлён');
    } catch {
      setMsg('Ошибка обновления');
    }
  };

  return (
    <div className={styles.root}>
      <h2>Настройки профиля</h2>

      {msg && <div className={styles.msg}>{msg}</div>}

      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label}>
          Email
          <input className={styles.input} value={user?.email ?? ''} disabled />
        </label>
        <label className={styles.label}>
          Имя
          <input className={styles.input} value={fullName} onChange={(e) => setFullName(e.target.value)} />
        </label>
        <label className={styles.label}>
          Телефон
          <input className={styles.input} value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>
        <label className={styles.label}>
          Адрес
          <input className={styles.input} value={address} onChange={(e) => setAddress(e.target.value)} />
        </label>
        <button className={styles.btn}>Сохранить</button>
      </form>
    </div>
  );
}

export default ProfileSettings;
