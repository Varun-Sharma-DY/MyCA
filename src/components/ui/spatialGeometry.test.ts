import { describe, expect, it } from 'vitest';
import { Box, directionalScore, firstInReadingOrder, pickBest } from './spatialGeometry';

const box = (left: number, top: number, w = 100, h = 40): Box => ({ left, top, right: left + w, bottom: top + h });

describe('directional navigation geometry', () => {
  // A 3 x 2 grid of cards, 20px apart.
  const grid = [box(0, 0), box(120, 0), box(240, 0), box(0, 60), box(120, 60), box(240, 60)];

  it('moves to the neighbour straight ahead in each direction', () => {
    const middleTop = grid[1];
    expect(pickBest(middleTop, grid, 'right')).toBe(2);
    expect(pickBest(middleTop, grid, 'left')).toBe(0);
    expect(pickBest(middleTop, grid, 'down')).toBe(4);
    expect(pickBest(grid[4], grid, 'up')).toBe(1);
  });

  it('finds nothing past the edge', () => {
    expect(pickBest(grid[2], grid, 'right')).toBe(-1);
    expect(pickBest(grid[0], grid, 'up')).toBe(-1);
  });

  it('prefers an item in line over a nearer one off to the side', () => {
    const from = box(0, 0);
    const inLine = box(0, 140);
    const diagonal = box(160, 70);
    expect(pickBest(from, [diagonal, inLine], 'down')).toBe(1);
  });

  it('among items in line, picks the better-aligned one', () => {
    const from = box(200, 0, 60, 30);
    const wide = box(0, 60, 600, 40); // a full-width row below
    const small = box(195, 60, 70, 30); // a button right under
    expect(pickBest(from, [wide, small], 'down')).toBe(1);
  });

  it('never moves to a container that encloses the start', () => {
    const from = box(20, 20, 50, 20);
    const container = box(0, 0, 400, 200);
    expect(directionalScore(from, container, 'down')).toBeNull();
    expect(directionalScore(from, container, 'right')).toBeNull();
  });

  it('treats a lifted card as still in its row', () => {
    const lifted = box(0, 56); // focused, raised 4px
    const neighbour = box(120, 60);
    const below = box(0, 140);
    expect(pickBest(lifted, [neighbour, below], 'down')).toBe(1);
    expect(pickBest(lifted, [neighbour, below], 'right')).toBe(0);
  });

  it('starts at the top-left item in reading order', () => {
    const boxes = [box(300, 10), box(0, 200), box(0, 12), box(150, 8)];
    expect(firstInReadingOrder(boxes)).toBe(2);
  });
});
