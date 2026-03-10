import React from 'react';
import Card from '../components/Card';
import styles from './Home.module.scss';

const SLIDES = [
  {
    id: 'stan-smith',
    titleGreen: 'Stan Smith,',
    titleBlack: 'Forever!',
    ctaText: 'КУПИТЬ',
    brandLabels: ['Adidas', 'Disney'],
    verticalLabel: 'KERMIT',
    imageUrl: null,
  },
  {
    id: 'new-arrivals',
    titleGreen: 'Новая',
    titleBlack: 'коллекция',
    ctaText: 'Смотреть',
    brandLabels: [],
    verticalLabel: '2024',
    imageUrl: null,
  },
];

function Home({
  items,
  searchValue,
  setSearchValue,
  onChangeSearchInput,
  onAddToFavorite,
  onAddToCart,
  favorites,
  isLoading,
}) {
  const [currentSlide, setCurrentSlide] = React.useState(0);

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const renderItems = () => {
    const filteredItems = items && items.filter((item) => item.title.toLowerCase().includes(searchValue.toLowerCase()));
    return (isLoading ? [...Array(10)] : filteredItems).map((item, index) => (
      <Card
        key={item?.id ?? item?.title ?? index}
        {...item}
        loading={isLoading}
        favorited={favorites && favorites.some((fav) => fav.title === item.title)}
        onFavorite={(obj) => onAddToFavorite(obj)}
        onPlus={(obj) => onAddToCart(obj)}
      />
    ));
  };

  const slide = SLIDES[currentSlide];

  return (
    <div className={styles.content}>
      <div className={styles.slider}>
        <div className={styles.sliderInner}>
          <div className={styles.sliderLeft}>
            {slide.brandLabels.length > 0 && (
              <div className={styles.sliderBrands}>
                {slide.brandLabels.map((label) => (
                  <span key={label} className={styles.sliderBrandLabel}>{label}</span>
                ))}
              </div>
            )}
            <h2 className={styles.sliderTitle}>
              <span className={styles.sliderTitleGreen}>{slide.titleGreen}</span>
              <span className={styles.sliderTitleBlack}> {slide.titleBlack}</span>
            </h2>
            <button type="button" className={styles.sliderCta}>
              {slide.ctaText}
            </button>
          </div>
          <div className={styles.sliderRight}>
            {slide.imageUrl ? (
              <div className={styles.sliderImage} style={{ backgroundImage: `url(${slide.imageUrl})` }} role="img" aria-label={slide.verticalLabel} />
            ) : (
              <div className={styles.sliderImagePlaceholder} />
            )}
            <span className={styles.sliderVerticalLabel}>{slide.verticalLabel}</span>
          </div>
          <button type="button" className={styles.sliderArrow} onClick={goToNext} aria-label="Следующий слайд">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div className={styles.search}>
        <h1>{searchValue ? `Поиск по запросу '${searchValue}'` : 'Все кроссовки'}</h1>
        <div className={styles.searchBlock}>
          <img src="/img/loupe.svg" alt="Search" width={15} height={15} />
          {searchValue && (
            <img
              onClick={() => setSearchValue('')}
              className={styles.btnRemove}
              src="/img/btn-remove.svg"
              alt="Clear"
            />
          )}
          <input onChange={onChangeSearchInput} value={searchValue} placeholder="Поиск ..." />
        </div>
      </div>
      <div className={styles.sneakers}>
        {renderItems()}
      </div>
    </div>
  );
}

export default Home;