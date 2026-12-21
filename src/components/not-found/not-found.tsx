import { NavLink } from 'react-router-dom';
import { AppRoute } from '../../constants';

function NotFound(): JSX.Element {
  return (
    <div>
      <p>404 Not Found</p>
      <NavLink to={AppRoute.Main}>Go to the main page</NavLink>
    </div>
  );
}

export default NotFound;
