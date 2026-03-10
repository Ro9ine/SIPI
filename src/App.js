import React from 'react'
import axios from 'axios'
import {Route} from 'react-router-dom'

import Home from './pages/Home'
import Favorites from './pages/Favorites'
import Orders from './pages/Orders'


import Header from './components/Header'
import Drawer from './components/Drawer';

export const AppContext = React.createContext({});

function App() {

  const [items, setItems] = React.useState([]);
  const [cartItems, setCartItems] = React.useState([]);
  const [favorites, setFavorites] = React.useState([]);
  const [searchValue, setSearchValue] = React.useState('');
  const [cartOpened, setCartOpened] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    async function fetchData() {
      const cartResponse = await axios.get('http://localhost:3001/cart');
      const favoritesResponse = await axios.get('http://localhost:3001/favorites');
      const itemsResponse = await axios.get('http://localhost:3001/items');  

      setItems(itemsResponse.data);
      
      // Фильтруем дубликаты в корзине, оставляя только уникальные товары
      const uniqueCartItems = [];
      const seenIds = new Set();
      cartResponse.data.forEach(item => {
        if (!seenIds.has(item.id)) {
          seenIds.add(item.id);
          uniqueCartItems.push(item);
        }
      });

      setIsLoading(false);

      setCartItems(uniqueCartItems);
      setFavorites(favoritesResponse.data);
    };

    fetchData();
  }, []);

  const onAddToCart = async (obj) => {
    const productId = String(obj.id);
    const cartItem = cartItems.find(
      (item) => String(item.productId ?? item.id) === productId
    );

    if (cartItem) {
      try {
        const { data } = await axios.get('http://localhost:3001/cart');
        const itemInDb = data.find(
          (item) => String(item.productId ?? item.id) === productId
        );
        if (itemInDb) {
          await axios.delete(`http://localhost:3001/cart/${itemInDb.id}`);
        }
        setCartItems((prev) =>
          prev.filter((item) => String(item.productId ?? item.id) !== productId)
        );
      } catch (error) {
        console.error('Ошибка при удалении из корзины:', error);
        setCartItems((prev) =>
          prev.filter((item) => String(item.productId ?? item.id) !== productId)
        );
      }
    } else {
      try {
        const payload = { ...obj, productId: obj.id };
        const { data } = await axios.post('http://localhost:3001/cart', payload);
        const cartRecord = { ...data, productId: data.productId ?? obj.id };
        setCartItems((prev) => [...prev, cartRecord]);
      } catch (error) {
        console.error('Ошибка при добавлении в корзину:', error);
      }
    }
  };

  const onRemoveItem = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/cart/${id}`);
      setCartItems((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error('Ошибка при удалении из корзины:', error);
      setCartItems((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const onAddToFavorite = async (obj) => {
    try{
      if (favorites.find(favObj => favObj.id === obj.id)){
        axios.delete(`http://localhost:3001/favorites/${obj.id}`);
      } else{
        const {data} = await axios.post('http://localhost:3001/favorites', obj);
        setFavorites(perv => [...perv, data]);
      }
    } catch{
      alert('Не удалось добавить в фавориты')
    }
  };

  const onChangeSearchInput = (event) =>{
    setSearchValue(event.target.value);
  };

  const isItemAdded = (id) => {
    return cartItems.some(
      (item) => String(item.productId ?? item.id) === String(id)
    );
  };

  return (
    <AppContext.Provider value={{items, cartItems, favorites, isItemAdded, onAddToFavorite, onAddToCart, setCartOpened, setCartItems}}>
      <div className="wrapper">

        {cartOpened&& <Drawer items={cartItems} onClose={() => setCartOpened(false)} onRemove={onRemoveItem} /> }
        
        <Header onClickCart={() => setCartOpened(true)}  />
        
        <Route path='/' exact>
          <Home 
            items={items} 
            cartItems = {cartItems}
            searchValue={searchValue} 
            setSearchValue={setSearchValue}
            onChangeSearchInput={onChangeSearchInput}
            onAddToFavorite={onAddToFavorite}
            onAddToCart={onAddToCart}
            favorites={favorites}
            isLoading={isLoading}
          />
        </Route>

        <Route path='/favorites'>
          <Favorites onAddToFavorite={onAddToFavorite}/>
        </Route>

        <Route path='/orders'>
          <Orders />
        </Route>

      </div>
    </AppContext.Provider>
  );
}

export default App;
