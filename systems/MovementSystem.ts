import { SPEED_SNAKE } from '@/constants/gameConfig';
import { InitialEntitiesProps } from '@/types/entities';
import { SystemProps } from '@/types/systems';

const MovementSystem = (
  entities: InitialEntitiesProps,
  { time }: SystemProps
) => {
  const { snake } = entities;

  if (time.current - snake.timeLastMove > SPEED_SNAKE) {
    snake.timeLastMove = time.current;

    snake.segments = snake.segments.map((segment) => {
      switch (snake.direction) {
        case 'UP':
          return [segment[0], segment[1] - 1];
        case 'DOWN':
          return [segment[0], segment[1] + 1];
        case 'LEFT':
          return [segment[0] - 1, segment[1]];
        case 'RIGHT':
          return [segment[0] + 1, segment[1]];
      }
    });
  }

  return entities;
};

export { MovementSystem };
