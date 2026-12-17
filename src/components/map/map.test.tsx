import { render } from '@testing-library/react';
import { Marker } from 'leaflet';
import { CITIES } from '../../constants';
import { makeOffer } from '../../mocks/offer';
import Map from './map';

const { markerMocks } = vi.hoisted(() => {
  const addTo = vi.fn();

  return {
    markerMocks: {
      addTo,
      setIcon: vi.fn(() => ({ addTo })),
    },
  };
});

vi.mock('leaflet', () => ({
  Icon: vi.fn(),
  Marker: vi.fn(() => ({
    setIcon: markerMocks.setIcon,
  })),
  layerGroup: vi.fn(() => ({
    addTo: vi.fn(),
  })),
  Map: vi.fn(() => ({
    setView: vi.fn(),
    addLayer: vi.fn(),
    removeLayer: vi.fn(),
  })),
  TileLayer: vi.fn(() => ({})),
}));

describe('Map', () => {
  it('renders a marker for every offer', () => {
    const offers = [
      makeOffer({ id: '1', location: { latitude: 48.86, longitude: 2.35, zoom: 13 } }),
      makeOffer({ id: '2', location: { latitude: 48.87, longitude: 2.36, zoom: 13 } }),
    ];

    render(<Map city={CITIES[0]} offers={offers} />);

    expect(Marker).toHaveBeenCalledTimes(2);
    expect(Marker).toHaveBeenCalledWith({ lat: 48.86, lng: 2.35 });
    expect(Marker).toHaveBeenCalledWith({ lat: 48.87, lng: 2.36 });
    expect(markerMocks.addTo).toHaveBeenCalledTimes(2);
  });
});
