import type { RefObject } from 'react';
import { renderHook } from '@testing-library/react-hooks';
import { Map, TileLayer } from 'leaflet';
import { CITIES, TILE_LAYER_ATTRIBUTION, TILE_LAYER_URL } from '../../constants';
import { useMap } from './use-map';

const { mapInstance } = vi.hoisted(() => ({
  mapInstance: {
    setView: vi.fn(),
    addLayer: vi.fn(),
  },
}));

vi.mock('leaflet', () => ({
  Map: vi.fn(() => mapInstance),
  TileLayer: vi.fn(() => ({})),
}));

const createRef = (element: HTMLDivElement | null): RefObject<HTMLDivElement> => (
  { current: element } as RefObject<HTMLDivElement>
);

describe('useMap', () => {
  beforeEach(() => {
    vi.mocked(Map).mockClear();
    vi.mocked(TileLayer).mockClear();
    mapInstance.setView.mockClear();
    mapInstance.addLayer.mockClear();
  });

  it('does not create a map without a container', () => {
    const { result } = renderHook(() => useMap(createRef(null), CITIES[0]));

    expect(result.current).toBeNull();
    expect(Map).not.toHaveBeenCalled();
  });

  it('creates a map once and moves it when the city changes', () => {
    const element = document.createElement('div');
    const { result, rerender } = renderHook(
      ({ city }) => useMap(createRef(element), city),
      { initialProps: { city: CITIES[0] } },
    );

    expect(result.error).toBeUndefined();
    expect(result.current).toBe(mapInstance);
    expect(Map).toHaveBeenCalledTimes(1);
    expect(Map).toHaveBeenCalledWith(element, {
      center: {
        lat: CITIES[0].location.latitude,
        lng: CITIES[0].location.longitude,
      },
      zoom: CITIES[0].location.zoom,
    });
    expect(TileLayer).toHaveBeenCalledWith(TILE_LAYER_URL, {
      attribution: TILE_LAYER_ATTRIBUTION,
    });
    expect(mapInstance.addLayer).toHaveBeenCalledTimes(1);

    rerender({ city: CITIES[1] });

    expect(Map).toHaveBeenCalledTimes(1);
    expect(mapInstance.setView).toHaveBeenCalledWith({
      lat: CITIES[1].location.latitude,
      lng: CITIES[1].location.longitude,
    }, CITIES[1].location.zoom);
  });
});
