import { memo, useEffect, useRef } from 'react';
import { Icon, Marker, layerGroup } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { City, Offer } from '../../types/offer';
import type { ActiveOfferId } from '../../types/handlers';
import { useMap } from '../hooks';
import './map.css';

type MapProps = {
  city: City;
  offers: Offer[];
  activeOfferId?: ActiveOfferId;
};

type IconPoint = [number, number];

const PIN_ICON_SIZE: IconPoint = [27, 39];
const PIN_ICON_ANCHOR: IconPoint = [13.5, 39];
const DEFAULT_PIN_URL = 'img/pin.svg';
const ACTIVE_PIN_URL = 'img/pin-active.svg';

const defaultCustomIcon = new Icon({
  iconUrl: DEFAULT_PIN_URL,
  iconSize: PIN_ICON_SIZE,
  iconAnchor: PIN_ICON_ANCHOR,
});

const activeCustomIcon = new Icon({
  iconUrl: ACTIVE_PIN_URL,
  iconSize: PIN_ICON_SIZE,
  iconAnchor: PIN_ICON_ANCHOR,
});

function Map({ city, offers, activeOfferId = null }: MapProps): JSX.Element {
  const mapRef = useRef<HTMLDivElement>(null);
  const map = useMap(mapRef, city);

  useEffect(() => {
    if (map) {
      const markerLayer = layerGroup().addTo(map);

      offers.forEach((offer) => {
        const marker = new Marker({
          lat: offer.location.latitude,
          lng: offer.location.longitude,
        });

        marker
          .setIcon(offer.id === activeOfferId ? activeCustomIcon : defaultCustomIcon)
          .addTo(markerLayer);
      });

      return () => {
        map.removeLayer(markerLayer);
      };
    }
  }, [map, offers, activeOfferId]);

  return (
    <div
      className="map__canvas"
      ref={mapRef}
    />
  );
}

export default memo(Map);
