import {Link} from 'react-router-dom'

import styles from './Header.module.scss'
import React from 'react';
import { AppContext } from '../../App';


function Header(props){

    const {cartItems} = React.useContext(AppContext);

    const totalSum = (cartItems?.length ? cartItems.reduce((sum, obj) => Number(obj.price) + sum, 0) : 0);
    return (
        <header>
            <div className={styles.headerLeft}>
                <Link to={'/'}>
                    <img src='/img/logo.svg' alt='Logotype' width={40} height={40} />
                    <div className={styles.headerInfo}> 
                        <h3>React Sneackers</h3>
                        <p>Магазин лучших кросовок</p>
                    </div>
                </Link>
            </div>
            <ul className={styles.headerRight}>
                <li onClick={props.onClickCart} className={styles.cartImage}>
                    <img src="/img/korzina.svg" alt='Cart' width={18} height={18} />
                    <span>{totalSum} руб.</span>
                </li>
                <li>
                    <Link to={'/favorites'}>
                        <img className={styles.liked} src="/img/heart.svg" alt='liked' width={18} height={18}/>
                    </Link>
                </li>
                <Link to={'/orders'}>
                    <li>
                        <img src="/img/person.svg" alt='User' width={18} height={18}/>
                    </li>
                </Link>
            </ul>
        </header>
    );
}

export default Header