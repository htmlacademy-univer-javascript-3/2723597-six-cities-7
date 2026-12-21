import { memo, useState, type MouseEvent } from 'react';
import classNames from 'classnames';
import { IconHref, SORT_CONTROL_TAB_INDEX, SortType } from '../../constants';
import type { SortTypeChangeHandler } from '../../types/handlers';

type SortOptionsProps = {
  activeSortType: SortType;
  onSortTypeChange: SortTypeChangeHandler;
};

const SORT_ARROW_SIZE = {
  width: 7,
  height: 4,
} as const;

function SortOptions({ activeSortType, onSortTypeChange }: SortOptionsProps): JSX.Element {
  const [isOpened, setIsOpened] = useState(false);

  const handleTypeClick = () => {
    setIsOpened((opened) => !opened);
  };

  const handleOptionClick = (event: MouseEvent<HTMLLIElement>) => {
    const selectedSortType = Object.values(SortType).find(
      (sortType) => sortType === event.currentTarget.dataset.sortType,
    );

    if (!selectedSortType) {
      return;
    }

    onSortTypeChange(selectedSortType);
    setIsOpened(false);
  };

  return (
    <form className="places__sorting" action="#" method="get">
      <span className="places__sorting-caption">Sort by</span>
      <span
        className="places__sorting-type"
        role="button"
        tabIndex={SORT_CONTROL_TAB_INDEX}
        onClick={handleTypeClick}
      >
        {activeSortType}
        <svg className="places__sorting-arrow" width={SORT_ARROW_SIZE.width} height={SORT_ARROW_SIZE.height}>
          <use xlinkHref={IconHref.ArrowSelect}></use>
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
            tabIndex={SORT_CONTROL_TAB_INDEX}
            data-sort-type={sortType}
            onClick={handleOptionClick}
          >
            {sortType}
          </li>
        ))}
      </ul>
    </form>
  );
}

export default memo(SortOptions);
