import { Direction } from '@/types/entities';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type ScoreProps = { value: Direction };

const ScoreRenderer = ({ value }: ScoreProps) => {
  return (
    <View>
      <Text style={styles.score}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  score: { color: 'yellow', fontSize: 35, fontWeight: '600' },
});

export default ScoreRenderer;
