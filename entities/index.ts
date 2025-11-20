import FoodRenderer from '@/components/FoodRenderer';
import SnakeRenderer from '@/components/SnakeRenderer';
import { InitialEntitiesProps } from '@/types/entities';
import {
  SPEED_SNAKE,
  GRID_SIZE,
  INITIAL_DIRECTION,
} from '@/constants/gameConfig';

export const InitialEntities = (): InitialEntitiesProps => ({
  snake: {
    segments: [
      [10, 10],
      [10, 11],
      [10, 12],
    ],
    renderer: SnakeRenderer,
    direction: INITIAL_DIRECTION,
    nextDirection: INITIAL_DIRECTION,
    timeLastMove: 0,
    speed: SPEED_SNAKE,
  },
  food: {
    position: [5, 5],
    renderer: FoodRenderer,
  },

  grid: {
    size: GRID_SIZE,
    bounds: [GRID_SIZE, GRID_SIZE],
  },
});
