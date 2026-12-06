import { memo, useCallback, type MouseEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import classNames from 'classnames';
import { CITIES } from '../../constants';
import { changeCity } from '../../store/action';
import type { AppDispatch } from '../../store';
import { getCity } from '../../store/selectors';
import type { City } from '../../types/offer';

function CitiesList(): JSX.Element {
  const dispatch = useDispatch<AppDispatch>();
  const activeCity = useSelector(getCity);
  const handleCityChange = useCallback((selectedCity: City) => {
    dispatch(changeCity(selectedCity));
  }, [dispatch]);

  const handleCityClick = (event: MouseEvent<HTMLAnchorElement>, selectedCity: City) => {
    event.preventDefault();
    handleCityChange(selectedCity);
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
                onClick={(event) => handleCityClick(event, city)}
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
