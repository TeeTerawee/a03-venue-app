import styles from "./card.module.css";

export default function Card() {
  return (
    <div className={styles.card}>
      <img src="/z.jpg" />
      <h3>The Bloom Pavilion</h3>
      <p>A stunning venue for weddings and celebrations</p>
    </div>
  );
}
