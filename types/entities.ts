interface FoodEntityProps {
  position: number[];
  renderer: React.ComponentType<FoodEntityProps>;

  [key: string]: any;
}

interface GridEntityProps {
  size: number;
  bounds: number[];

  [key: string]: any;
}

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
interface SnakeEntityProps {
  segments: [number, number][];
  renderer: React.ComponentType<SnakeEntityProps>;
  direction: Direction;
  nextDirection: Direction;
  timeLastMove: number;
  speed: number;
  [key: string]: any;
}

interface InitialEntitiesProps {
  snake: SnakeEntityProps;
  food: FoodEntityProps;
  grid: GridEntityProps;
}

export {
  FoodEntityProps,
  GridEntityProps,
  SnakeEntityProps,
  InitialEntitiesProps,
  Direction,
};
