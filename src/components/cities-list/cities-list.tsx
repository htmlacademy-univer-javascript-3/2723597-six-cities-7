import type { MouseEvent } from 'react';
import classNames from 'classnames';
import type { City } from '../../types/offer';

type CitiesListProps = {
  cities: City[];
  activeCity: City;
  onCityChange: (city: City) => void;
};

function CitiesList({ cities, activeCity, onCityChange }: CitiesListProps): JSX.Element {
  const handleCityClick = (event: MouseEvent<HTMLAnchorElement>, city: City) => {
    event.preventDefault();
    onCityChange(city);
  };

  return (
    <div className="tabs">
      <section className="locations container">
        <ul className="locations__list tabs__list">
          {cities.map((city) => (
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

export default CitiesList;
