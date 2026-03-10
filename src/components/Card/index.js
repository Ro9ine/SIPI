import React from 'react';
import ContentLoader from "react-content-loader"

import { AppContext } from '../../App';

import styles from './Card.module.scss'

function Card({
    id, 
    onFavorite, 
    onPlus, 
    title, 
    imageUrl, 
    price, 
    favorited=false,
    loading=false
}){
    const {isItemAdded} = React.useContext(AppContext);
    const [isFavorite, setIsFavorite] = React.useState(favorited);

    const onClickPlus = () => {
        onPlus({id, title, imageUrl, price});
    };

    const onClickFavorite = () => {
        onFavorite({id, title, imageUrl, price});
        setIsFavorite(!isFavorite)      
    };

    return(
        <div className={styles.card}>
            {
                loading?  <ContentLoader 
                    speed={2}
                    width={160}
                    height={190}
                    viewBox="0 0 160 190"
                    backgroundColor="#f3f3f3"
                    foregroundColor="#ecebeb"
                >
                    <rect x="0" y="9" rx="10" ry="10" width="160" height="90" /> 
                    <rect x="0" y="110" rx="5" ry="5" width="160" height="15" /> 
                    <rect x="0" y="130" rx="5" ry="5" width="110" height="15" /> 
                    <rect x="0" y="165" rx="5" ry="5" width="90" height="25" /> 
                    <rect x="124" y="160" rx="10" ry="10" width="32" height="32" />
                </ContentLoader> : 
                <>
                    <div className={styles.favorite}>
                        {onFavorite && <img onClick={onClickFavorite}  src={isFavorite? '/img/liked.svg' : '/img/unliked.svg'} alt="Unliked" width={32} height={32}/>}
                    </div>
                    <img src={imageUrl} alt="Sneakers" width={133} height={112} />
                    <h5>{title}</h5>
                    <div className={styles.cardBottom}>
                        <div className={styles.cardCost}>
                            <span>Цена:</span>
                            <b>{price} руб.</b>
                        </div>
                            {onPlus && <img 
                                className={styles.plus} 
                                onClick={onClickPlus} 
                                src={isItemAdded(id)? '/img/checked.svg' : '/img/plus.svg'} 
                                alt="Plus" width={32} height={32}
                            />    }            
                    </div>
                </>
            }
            
        </div>
    );
}

export default Card;