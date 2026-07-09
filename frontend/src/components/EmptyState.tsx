import styles from './EmptyState.module.css';

interface Props {
  icon?: string;
  title: string;
  description?: string;
  action?: { label: string; to: string };
}

function EmptyState({ icon = '📭', title, description, action }: Props) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.icon}>{icon}</span>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {action && (
        <a href={action.to} className={styles.action}>
          {action.label}
        </a>
      )}
    </div>
  );
}

export default EmptyState;
