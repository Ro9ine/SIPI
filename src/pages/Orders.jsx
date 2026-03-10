import React from 'react';
import axios from 'axios';

import Card from '../components/Card';
import styles from './Orders.module.scss';

function Orders() {
  const [orders, setOrders] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get('http://localhost:3001/orders');
        setOrders(data.map((obj) => obj.items).flat());
        setIsLoading(false);
      } catch (error) {
        alert('Ошибка при запросе заказов');
        console.log(error);
      }
    })();
  }, []);

  return (
    <div className={styles.content}>
      <div className={styles.search}>
        <h1>Мои заказы</h1>
      </div>
      <div className={styles.sneakers}>
        {(isLoading ? [...Array(8)] : orders).map((item, index) => (
          <Card key={item?.id ?? index} loading={isLoading} {...item} />
        ))}
      </div>
    </div>
  );
}

export default Orders;