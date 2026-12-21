import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import classNames from 'classnames';
import { AppRoute, AuthorizationStatus, BookmarkButtonVariant, ErrorMessageVariant, IconHref } from '../../constants';
import { changeFavoriteStatus } from '../../store/api-actions';
import type { AppDispatch } from '../../store';
import { getAuthorizationStatus } from '../../store/selectors';
import { useIsMounted } from '../hooks';
import ErrorMessage from '../error-message/error-message';

type BookmarkButtonProps = {
  offerId: string;
  isFavorite: boolean;
  variant?: BookmarkButtonVariant;
};

const FAVORITE_ERROR_MESSAGE = 'Failed to update favorites';

const buttonClassName = {
  [BookmarkButtonVariant.Card]: 'place-card__bookmark-button',
  [BookmarkButtonVariant.Offer]: 'offer__bookmark-button',
} as const;

const iconClassName = {
  [BookmarkButtonVariant.Card]: 'place-card__bookmark-icon',
  [BookmarkButtonVariant.Offer]: 'offer__bookmark-icon',
} as const;

const iconSize = {
  [BookmarkButtonVariant.Card]: { width: 18, height: 19 },
  [BookmarkButtonVariant.Offer]: { width: 31, height: 33 },
} as const;

function BookmarkButton({ offerId, isFavorite, variant = BookmarkButtonVariant.Card }: BookmarkButtonProps): JSX.Element {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const authorizationStatus = useSelector(getAuthorizationStatus);
  const isMountedRef = useIsMounted();
  const [errorMessage, setErrorMessage] = useState('');

  const handleBookmarkClick = () => {
    if (authorizationStatus !== AuthorizationStatus.Auth) {
      navigate(AppRoute.Login);

      return;
    }

    setErrorMessage('');
    dispatch(changeFavoriteStatus(offerId, !isFavorite))
      .catch(() => {
        if (isMountedRef.current) {
          setErrorMessage(FAVORITE_ERROR_MESSAGE);
        }
      });
  };

  return (
    <>
      <button
        className={classNames(buttonClassName[variant], 'button', {
          [`${buttonClassName[variant]}--active`]: isFavorite,
        })}
        type="button"
        onClick={handleBookmarkClick}
      >
        <svg className={iconClassName[variant]} width={iconSize[variant].width} height={iconSize[variant].height}>
          <use xlinkHref={IconHref.Bookmark}></use>
        </svg>
        <span className="visually-hidden">{isFavorite ? 'In bookmarks' : 'To bookmarks'}</span>
      </button>
      {errorMessage && (
        <ErrorMessage message={errorMessage} variant={ErrorMessageVariant.Inline} />
      )}
    </>
  );
}

export default BookmarkButton;
