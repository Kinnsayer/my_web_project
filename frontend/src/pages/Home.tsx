import Calculator from "../components/Calculator";
import styles from "./Home.module.css";

function Home() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <h1 className={styles.title}>
          Контролируйте стоимость электроэнергии.
          <br />
          Выберите свою тарифную корзину
        </h1>
        <p className={styles.subtitle}>
          Прозрачные тарифы, прогнозируемый счёт и полный контроль потребления —
          в одном личном кабинете.
        </p>
        <a href="/tariffs" className={styles.cta}>
          Подобрать тариф
        </a>
      </section>

      {/* Калькулятор + карточки корзин */}
      <Calculator />
    </>
  );
}

export default Home;
