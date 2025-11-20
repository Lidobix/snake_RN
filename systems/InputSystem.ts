import { InitialEntitiesProps } from '@/types/entities';
import {
  SystemProps,
  TouchEventProps,
  TouchSystemProps,
} from '@/types/systems';

import { Dispatch } from 'react';
// let isTouchFinished = false;

interface SwipeEventProps {
  isFinished: boolean;
  start: TouchEventProps;
  end: TouchEventProps;
}

const swipeEvent: SwipeEventProps = {
  isFinished: true,
  start: { event: { locationX: 0, locationY: 0 }, type: 'start' },
  end: { event: { locationX: 0, locationY: 0 }, type: 'end' },
};

const InputSystem = (
  entities: InitialEntitiesProps,
  { touches, dispatch }: SystemProps
) => {
  if (touches.length > 0) {
    //  console.log('on filtre...', swipeEvent.isFinished);
    const { snake } = entities;

    if (touches.length > 0) {
      if (swipeEvent.isFinished) {
        const start = touches.filter((touch) => touch.type === 'start')[0];

        if (start) {
          swipeEvent.start = start;
        }
        // swipeEvent.start = touches.filter((touch) => touch.type === 'start')[0];
        // console.log(swipeEvent.start);
        swipeEvent.isFinished = false;
      }
      // swipeEvent.end = touches.filter((touch) => touch.type === 'end')[0];
      if (!swipeEvent.isFinished) {
        const end = touches.filter((touch) => touch.type === 'end')[0];

        if (end) {
          swipeEvent.end = end;

          const horizontalDeplacement =
            swipeEvent.end.event.locationX - swipeEvent.start.event.locationX;
          const verticalDeplacement =
            swipeEvent.end.event.locationY - swipeEvent.start.event.locationY;

          const isVertical: boolean =
            Math.abs(verticalDeplacement) - Math.abs(horizontalDeplacement) > 0;
          const isHorizontal = !isVertical;

          console.log('deplaceme,t: ', {
            verticalDeplacement,
            horizontalDeplacement,
            isHorizontal,
            isVertical,
          });

          if (isHorizontal) {
            snake.direction = horizontalDeplacement < 0 ? 'LEFT' : 'RIGHT';
          } else {
            snake.direction = verticalDeplacement > 0 ? 'DOWN' : 'UP';
          }

          console.log(snake.direction);
          dispatch({ type: 'update_score', score: snake.direction });
          // dispatch({ type: 'score_update', score: snake.direction });
          // swipeEvent.isFinished = true;
        }
      }

      // console.log(swipeEvent.end);
      // swipeEvent.isFinished = true;
      //  }

      // console.log('end', end);
    }
    //  console.log(touches.filter((event) => event.type === 'end'));
  }

  return entities;
};

export { InputSystem };

const end = [
  {
    delta: {
      locationX: 0.3746337890625,
      locationY: 1.220611572265625,
      pageX: 0.3746337890625,
      pageY: 1.22064208984375,
      timestamp: 17,
    },
    event: {
      changedTouches: [Array],
      identifier: 0,
      locationX: 156.56063842773438,
      locationY: 207.2622833251953,
      pageX: 164.1796875,
      pageY: 526.1194458007812,
      target: 14,
      targetSurface: 151,
      timestamp: 4834777,
      touches: [Array],
    },
    id: 0,
    type: 'move',
  },
  {
    event: {
      changedTouches: [Array],
      identifier: 0,
      locationX: 156.56063842773438,
      locationY: 206.8277587890625,

      pageX: 164.1796875,
      pageY: 525.6848754882812,
      target: 14,
      targetSurface: 151,
      timestamp: 4834788,
      touches: [Array],
    },
    id: 0,
    type: 'end',
  },
];
