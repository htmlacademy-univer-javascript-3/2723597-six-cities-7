import { memo, type MouseEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import classNames from 'classnames';
import { CITIES } from '../../constants';
import { changeCity } from '../../store/action';
import type { AppDispatch } from '../../store';
import { getCity } from '../../store/selectors';

function CitiesList(): JSX.Element {
  const dispatch = useDispatch<AppDispatch>();
  const activeCity = useSelector(getCity);

  const handleCityClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const selectedCity = CITIES.find((city) => city.name === event.currentTarget.dataset.cityName);

    if (selectedCity) {
      dispatch(changeCity(selectedCity));
    }
  };

  return (
    <div className="tabs">
      <section className="locations container">
        <ul className="locations__list tabs__list">
          {CITIES.map((city) => (
            <li className="locations__item" key={city.name}>
              <a
                className={classNames('locations__item-link', 'tabs__item', {
                  'tabs__item--active': city.name === activeCity.name,
                })}
                href="#"
                data-city-name={city.name}
                onClick={handleCityClick}
              >
                <span>{city.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default memo(CitiesList);
