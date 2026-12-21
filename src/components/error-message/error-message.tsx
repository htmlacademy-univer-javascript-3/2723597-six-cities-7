import classNames from 'classnames';
import { ErrorMessageVariant } from '../../constants';
import './error-message.css';

type ErrorMessageProps = {
  message: string;
  variant?: ErrorMessageVariant;
};

function ErrorMessage({ message, variant = ErrorMessageVariant.Form }: ErrorMessageProps): JSX.Element {
  return (
    <p className={classNames('error-message', `error-message--${variant}`)}>{message}</p>
  );
}

export default ErrorMessage;
