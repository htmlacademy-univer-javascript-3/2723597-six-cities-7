import Header from '../header/header';
import CitiesList from '../cities-list/cities-list';
import MainOffers from './main-offers';

function Main(): JSX.Element {
  return (
    <div className="page page--gray page--main">
      <Header isLogoActive />
      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>
        <CitiesList />
        <MainOffers />
      </main>
    </div>
  );
}

export default Main;
