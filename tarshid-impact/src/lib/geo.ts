import { geoMercator } from 'd3-geo';
import { PROJECTION } from '@/data/geo.generated';

const proj = geoMercator().scale(PROJECTION.scale).translate(PROJECTION.translate);
export function project(coords: [number, number]): [number, number] {
  const p = proj(coords);
  return p ? [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10] : [0, 0];
}
