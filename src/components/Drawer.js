import React from "react";
import axios from 'axios'

import Info from "./info";
import { AppContext } from "../App";
import styles from "./Drawer/Drawer.module.scss";

const delay = () => new Promise((resolve) => setTimeout(resolve, 300));

function Drawer({ onClose, items = [], onRemove }) {
  const { cartItems, setCartItems } = React.useContext(AppContext);
  const totalSum = (cartItems?.length ? cartItems.reduce((sum, obj) => Number(obj.price) + sum, 0) : 0);

  React.useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const [isOrderComplete, setIsOrderComplete] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [orderId, setOrderId] = React.useState(null);
  const [showOrderForm, setShowOrderForm] = React.useState(false);
  const [formErrors, setFormErrors] = React.useState({});
  const [formData, setFormData] = React.useState({
    name: '',
    phoneOrTelegram: '',
    address: '',
    deliveryTime: '',
  });

  const openOrderForm = () => {
    setFormErrors({});
    setFormData({ name: '', phoneOrTelegram: '', address: '', deliveryTime: '' });
    setShowOrderForm(true);
  };

  const closeOrderForm = () => {
    setShowOrderForm(false);
    setFormErrors({});
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name?.trim()) errors.name = 'Введите имя';
    if (!formData.phoneOrTelegram?.trim()) errors.phoneOrTelegram = 'Введите телефон или Telegram';
    if (!formData.address?.trim()) errors.address = 'Введите адрес доставки';
    if (!formData.deliveryTime?.trim()) errors.deliveryTime = 'Укажите время доставки';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const onSubmitOrder = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const itemsToClear = [...cartItems];
    try {
      setIsLoading(true);
      const { data } = await axios.post('http://localhost:3001/orders', {
        items: cartItems,
        name: formData.name.trim(),
        phoneOrTelegram: formData.phoneOrTelegram.trim(),
        address: formData.address.trim(),
        deliveryTime: formData.deliveryTime.trim(),
      });
      setOrderId(data.id);
      setIsOrderComplete(true);
      setShowOrderForm(false);
      setCartItems([]);
      for (let i = 0; i < itemsToClear.length; i++) {
        const item = itemsToClear[i];
        await axios.delete('http://localhost:3001/cart/' + item.id);
        await delay();
      }
    } catch (error) {
      alert('Ошибка при создании заказа :(');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.drawer}>
        <h2>Корзина <img onClick={onClose} className={styles.btnRemove} src="/img/btn-remove.svg" alt="Close" /></h2>

        {items.length > 0 ? (
          <>
            <div className={styles.items}>
              {items.map((obj) => (
                <div key={obj.id} className={styles.cartItem}>
                  <div
                    style={{ backgroundImage: `url(${obj.imageUrl})` }}
                    className={styles.cartItemImg}
                    role="img"
                    aria-label="Sneakers"
                  />
                  <div className={styles.cartItemText}>
                    <p>{obj.title}</p>
                    <b>{obj.price} руб.</b>
                  </div>
                  <img onClick={() => onRemove(obj.id)} className={styles.btnRemove} src="/img/btn-remove.svg" alt="Remove" />
                </div>
              ))}
            </div>

            <div className={styles.cartTotalBlock}>
              <ul>
                <li>
                  <span>Итого:</span>
                  <div></div>
                  <b>{totalSum} руб.</b>
                </li>
                <li>
                  <span>Налог 5%:</span>
                  <div></div>
                  <b>{(totalSum / 100) * 5} руб.</b>
                </li>
              </ul>
              <button type="button" disabled={isLoading} onClick={openOrderForm} className={styles.greenButton}>
                Оформить заказ
                <img src="/img/arrow.svg" alt="arrow" />
              </button>
            </div>
          </>
        ) : (
          <Info
            title={isOrderComplete ? "Заказ оформлен!" : "Корзина пустая"}
            description={isOrderComplete ? `Ваш заказ №${orderId} скоро будет передан курьерской службе` : "Добавьте хотя бы одну пару кроссовок в корзину, чтобы сделать заказ."}
            image={isOrderComplete ? "/img/order-complete.png" : "/img/empty-cart.png"}
          />
        )}
      </div>

      {showOrderForm && (
        <div className={styles.orderFormOverlay} onClick={closeOrderForm}>
          <div className={styles.orderFormDrawer} onClick={(e) => e.stopPropagation()}>
            <h3>Оформление заказа</h3>
            <form onSubmit={onSubmitOrder}>
              <label>
                Имя <span className={styles.required}>*</span>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Ваше имя"
                />
                {formErrors.name && <span className={styles.formError}>{formErrors.name}</span>}
              </label>
              <label>
                Телефон или Telegram <span className={styles.required}>*</span>
                <input
                  type="text"
                  value={formData.phoneOrTelegram}
                  onChange={(e) => setFormData((prev) => ({ ...prev, phoneOrTelegram: e.target.value }))}
                  placeholder="+7 999 123-45-67 или @username"
                />
                {formErrors.phoneOrTelegram && <span className={styles.formError}>{formErrors.phoneOrTelegram}</span>}
              </label>
              <label>
                Адрес доставки <span className={styles.required}>*</span>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData((prev) => ({ ...prev, address: e.target.value }))}
                  placeholder="Город, улица, дом, квартира"
                />
                {formErrors.address && <span className={styles.formError}>{formErrors.address}</span>}
              </label>
              <label>
                Время доставки <span className={styles.required}>*</span>
                <input
                  type="text"
                  value={formData.deliveryTime}
                  onChange={(e) => setFormData((prev) => ({ ...prev, deliveryTime: e.target.value }))}
                  placeholder="Например: 14:00–16:00"
                />
                {formErrors.deliveryTime && <span className={styles.formError}>{formErrors.deliveryTime}</span>}
              </label>
              <div className={styles.orderFormActions}>
                <button type="button" className={styles.grayButton} onClick={closeOrderForm}>Отмена</button>
                <button type="submit" disabled={isLoading} className={styles.grayButton}>
                  {isLoading ? 'Отправка...' : 'Отправить заказ'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Drawer;