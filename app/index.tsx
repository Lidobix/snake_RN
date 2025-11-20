// app/index.js

import GameGrid from '@/components/GameGrid';
import ScoreRenderer from '@/components/ScoreRenderer';
import { InitialEntities } from '@/entities';
import { AllSystems } from '@/systems';
import { Direction } from '@/types/entities';
import { DispatchParameterProps } from '@/types/systems';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GameEngine } from 'react-native-game-engine';
import { INITIAL_DIRECTION } from '@/constants/gameConfig';

export default function HomeScreen() {
  const [running, setRunning] = useState(true);
  const [score, setScore] = useState<Direction>(INITIAL_DIRECTION);

  const handleGameEvent = (e: DispatchParameterProps) => {
    if (e.type === 'update_score' && e.score) {
      setScore(e.score);
    }
  };

  return (
    <View style={styles.container}>
      <ScoreRenderer value={score}></ScoreRenderer>
      <GameGrid>
        <GameEngine
          style={styles.gameEngine}
          systems={AllSystems}
          running={running}
          entities={InitialEntities()}
          onEvent={handleGameEvent}
        ></GameEngine>
      </GameGrid>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#3480e2ff',
  },
  gameEngine: {
    flex: 1,
  },

  title: { fontSize: 24, marginBottom: 20 },
});
