import React from 'react';
import { AppContext } from '../App';
import styles from './Info/Info.module.scss';

const Info = ({ title, image, description }) => {
  const { setCartOpened } = React.useContext(AppContext);

  return (
    <div className={styles.cartEmpty}>
      <img width={120} height={120} src={image} alt="Empty cart" />
      <h2>{title}</h2>
      <p>{description}</p>
      <button type="button" onClick={() => setCartOpened(false)} className={styles.greenButton}>
        Вернуться назад
        <img src="/img/arrow.svg" alt="arrow" />
      </button>
    </div>
  );
};

export default Info;
