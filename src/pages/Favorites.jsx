import React from 'react'; 
import Card from '../components/Card'
import { AppContext } from '../App';

function Favorites({onAddToFavorite}){

  const {favorites} = React.useContext(AppContext);
    return(
        <div className="content">
          <div className="search">
            <h1 >Мои закладки</h1>
          </div> 

          <div className="sneakers">
             {
              favorites.map((item) => (
                <Card 
                  key ={item.title}
                  favorited={true}
                  onFavorite={onAddToFavorite}
                  {...item}
                />
            ))}
          </div>
        </div>
    );
};

export default Favorites;