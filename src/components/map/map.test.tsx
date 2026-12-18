import { render } from '@testing-library/react';
import { Icon, Marker } from 'leaflet';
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
  beforeEach(() => {
    vi.mocked(Marker).mockClear();
    markerMocks.setIcon.mockClear();
    markerMocks.addTo.mockClear();
  });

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

  it('uses the orange icon for the active offer', () => {
    const offers = [
      makeOffer({ id: '1', location: { latitude: 48.86, longitude: 2.35, zoom: 13 } }),
      makeOffer({ id: '2', location: { latitude: 48.87, longitude: 2.36, zoom: 13 } }),
    ];

    render(<Map city={CITIES[0]} offers={offers} activeOfferId="2" />);

    const icons = vi.mocked(Icon).mock.instances;
    expect(Icon).toHaveBeenCalledWith({
      iconUrl: 'img/pin-active.svg',
      iconSize: [27, 39],
      iconAnchor: [13.5, 39],
    });
    expect(markerMocks.setIcon).toHaveBeenNthCalledWith(1, icons[0]);
    expect(markerMocks.setIcon).toHaveBeenNthCalledWith(2, icons[1]);
  });
});
