import styles from './TransactionList.module.css';

export interface Transaction {
  id: string;
  description: string;
  amount: string;
  date: string;
}

export interface TransactionListProps {
  transactions?: Transaction[];
}

export function TransactionList({ transactions = [] }: TransactionListProps) {
  return (
    <ul className={styles.list}>
      {transactions.map((transaction) => (
        <li key={transaction.id} className={styles.item}>
          <div>
            <p className={styles.description}>{transaction.description}</p>
            <span className={styles.date}>{transaction.date}</span>
          </div>
          <span className={styles.amount}>{transaction.amount}</span>
        </li>
      ))}
    </ul>
  );
}
