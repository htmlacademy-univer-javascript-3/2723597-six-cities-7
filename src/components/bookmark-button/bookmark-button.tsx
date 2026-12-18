import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import classNames from 'classnames';
import { AppRoute, AuthorizationStatus } from '../../constants';
import { changeFavoriteStatus } from '../../store/api-actions';
import type { AppDispatch } from '../../store';
import { getAuthorizationStatus } from '../../store/selectors';

type BookmarkButtonProps = {
  offerId: string;
  isFavorite: boolean;
  variant?: 'card' | 'offer';
};

const buttonClassName = {
  card: 'place-card__bookmark-button',
  offer: 'offer__bookmark-button',
} as const;

const iconClassName = {
  card: 'place-card__bookmark-icon',
  offer: 'offer__bookmark-icon',
} as const;

const iconSize = {
  card: { width: 18, height: 19 },
  offer: { width: 31, height: 33 },
} as const;

function BookmarkButton({ offerId, isFavorite, variant = 'card' }: BookmarkButtonProps): JSX.Element {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const authorizationStatus = useSelector(getAuthorizationStatus);

  const handleClick = () => {
    if (authorizationStatus !== AuthorizationStatus.Auth) {
      navigate(AppRoute.Login);

      return;
    }

    dispatch(changeFavoriteStatus(offerId, !isFavorite));
  };

  return (
    <button
      className={classNames(buttonClassName[variant], 'button', {
        [`${buttonClassName[variant]}--active`]: isFavorite,
      })}
      type="button"
      onClick={handleClick}
    >
      <svg className={iconClassName[variant]} width={iconSize[variant].width} height={iconSize[variant].height}>
        <use xlinkHref="#icon-bookmark"></use>
      </svg>
      <span className="visually-hidden">{isFavorite ? 'In bookmarks' : 'To bookmarks'}</span>
    </button>
  );
}

export default BookmarkButton;
