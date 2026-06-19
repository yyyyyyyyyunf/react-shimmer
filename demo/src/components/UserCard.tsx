import styles from './UserCard.module.css';

export interface User {
  name: string;
  role: string;
  avatar: string;
}

export interface UserCardProps {
  user?: User | null;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <div className={styles.card}>
      <img className={styles.avatar} src={user?.avatar} alt={user?.name ?? 'User avatar'} />
      <div className={styles.info}>
        <h2 className={styles.name}>{user?.name ?? 'Unknown'}</h2>
        <p className={styles.role}>{user?.role ?? 'Unknown role'}</p>
      </div>
    </div>
  );
}
