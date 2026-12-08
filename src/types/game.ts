export type MathOperation = 'addition' | 'subtraction' | 'multiplication' | 'division';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface MathQuestion {
  id: string;
  operation: MathOperation;
  expression: string;
  correctAnswer: number;
  options: number[];
}

export interface SoilBlock {
  id: string;
  row: number;
  col: number;
  hasDiamond: boolean;
  dug: boolean;
  diamondCollected: boolean;
  /** Visual pebble/texture variation index 0..3 */
  textureSeed: number;
}

export type GameStatus = 'PLAYING' | 'DISCOVERING' | 'QUESTION' | 'GAME_OVER' | 'EXITED';

export interface BurstParticle {
  id: string;
  row: number;
  col: number;
  tx: number;
  ty: number;
  rot: number;
  color: string;
  size: number;
  isDiamondSparkle: boolean;
}
