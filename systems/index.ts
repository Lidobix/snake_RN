// systems/index.ts
import { CollisionSystem } from './CollisionSystem';
import { InputSystem } from './InputSystem';
import { MovementSystem } from './MovementSystem';

export const AllSystems = [
  InputSystem, // Gère les gestes de l'utilisateur
  MovementSystem, // Avance la tête et déplace le corps
  //CollisionSystem, // Vérifie les murs et la nourriture
];
