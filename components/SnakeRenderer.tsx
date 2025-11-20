import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CELL_SIZE } from '@/constants/gameConfig';
import { SnakeEntityProps } from '@/types/entities';

const SnakeRenderer: React.FC<SnakeEntityProps> = (entities) => {
  const { segments } = entities;

  return (
    <View>
      {/* 1. Parcourir tous les segments du serpent */}
      {segments.map((segment, index) => {
        // [x, y] sont les coordonnées logiques sur la grille
        const [x, y] = segment;

        // 2. Calculer la position en pixels
        const segmentStyle = {
          // Conversion de l'unité de grille en pixels d'écran
          left: x * CELL_SIZE,
          top: y * CELL_SIZE,

          // Définir la taille basée sur la constante
          width: CELL_SIZE,
          height: CELL_SIZE,

          // Indiquer la couche d'affichage (zIndex) pour être au-dessus de la grille
          zIndex: 2,
        };

        return (
          // Le segment est un simple View positionné absolument
          <View
            key={index} // La clé est l'index dans le tableau de segments
            style={[styles.segment, segmentStyle]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  segment: {
    backgroundColor: 'lime', // Couleur du serpent
    position: 'absolute', // **Crucial** : Positionnement par rapport au GameEngine/GameGrid
    borderRadius: 2, // Optionnel : petits bords arrondis
  },
});

export default SnakeRenderer;

//  {"direction": "UP", "layout": {"height": 396, "width": 396, "x": 2, "y": 2}, "nextDirection": "UP", "renderer": [Function SnakeRenderer], "screen": {"fontScale": 1, "height": 731.4285714285714, "scale": 3.5, "width": 411.42857142857144}, "segments": [[10, 10], [10, 11], [10, 12]], "speed": 250}
