import { ReactNode } from 'react';
import React, { StyleSheet, View } from 'react-native';

import { GAME_DIMENSION } from '@/constants/gameConfig';

interface GameGridProps {
  children: ReactNode;
}

export default function GameGrid({ children }: GameGridProps) {
  return <View style={styles.gameGrid}>{children}</View>;
}
const styles = StyleSheet.create({
  gameGrid: {
    width: GAME_DIMENSION,
    height: GAME_DIMENSION,
    borderWidth: 2,
    borderColor: '#777',
    backgroundColor: '#111',
    position: 'relative',
    overflow: 'hidden',
  },
});
