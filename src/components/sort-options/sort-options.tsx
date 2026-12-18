import { memo, useState } from 'react';
import classNames from 'classnames';
import { SortType } from '../../constants';

type SortOptionsProps = {
  activeSortType: SortType;
  onSortTypeChange: (sortType: SortType) => void;
};

function SortOptions({ activeSortType, onSortTypeChange }: SortOptionsProps): JSX.Element {
  const [isOpened, setIsOpened] = useState(false);

  const handleTypeClick = () => {
    setIsOpened((opened) => !opened);
  };

  const handleOptionClick = (sortType: SortType) => {
    onSortTypeChange(sortType);
    setIsOpened(false);
  };

  return (
    <form className="places__sorting" action="#" method="get">
      <span className="places__sorting-caption">Sort by</span>
      <span
        className="places__sorting-type"
        tabIndex={0}
        onClick={handleTypeClick}
      >
        {activeSortType}
        <svg className="places__sorting-arrow" width={7} height={4}>
          <use xlinkHref="#icon-arrow-select"></use>
        </svg>
      </span>
      <ul
        className={classNames('places__options', 'places__options--custom', {
          'places__options--opened': isOpened,
        })}
      >
        {Object.values(SortType).map((sortType) => (
          <li
            key={sortType}
            className={classNames('places__option', {
              'places__option--active': sortType === activeSortType,
            })}
            tabIndex={0}
            onClick={() => handleOptionClick(sortType)}
          >
            {sortType}
          </li>
        ))}
      </ul>
    </form>
  );
}

export default memo(SortOptions);
