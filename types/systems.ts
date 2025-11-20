import { Direction } from './entities';

interface TimeSystemProps {
  current: number;
  delta: number;
  previous: number;
  previousDelta: number;
}

interface TouchEventProps {
  event: {
    // changedTouches: [];
    // identifier: number;
    locationX: number;
    locationY: number;
    // pageX: number;
    // pageY: number;
    // target: number;
    // targetSurface: number;
    // timestamp: number;
    // touches: [];
  };
  // id: number;
  type: 'move' | 'end' | 'start';
  // delta?: any;
}

type TouchSystemProps = TouchEventProps[];

interface DispatchParameterProps {
  type: string;
  score?: Direction;
}

type DispatchSytemProps = (parameter: DispatchParameterProps) => void;

interface SystemProps {
  time: TimeSystemProps;
  touches: TouchSystemProps;
  dispatch: DispatchSytemProps;
}

export {
  TimeSystemProps,
  SystemProps,
  TouchSystemProps,
  DispatchParameterProps,
  TouchEventProps,
};
