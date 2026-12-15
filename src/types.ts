export type IrisSpecies = 'setosa' | 'versicolor' | 'virginica';

export interface IrisSample {
  id: number;
  sepalLength: number;
  sepalWidth: number;
  petalLength: number;
  petalWidth: number;
  species: IrisSpecies;
}

export interface SpeciesRange {
  min: number;
  max: number;
  mean: number;
  stdDev: number;
  p25: number;
  p75: number;
}

export interface SpeciesFeatureRanges {
  sepalLength: SpeciesRange;
  sepalWidth: SpeciesRange;
  petalLength: SpeciesRange;
  petalWidth: SpeciesRange;
}

export interface SpeciesInfo {
  id: IrisSpecies;
  name: string;
  scientificName: string;
  color: string;
  badgeBg: string;
  badgeText: string;
  borderColor: string;
  progressBarColor: string;
  description: string;
  keyFeatures: string[];
  ranges: SpeciesFeatureRanges;
}

export interface PredictionConfidence {
  species: IrisSpecies;
  displayName: string;
  probability: number; // 0 to 1
  percentage: number; // 0 to 100
  color: string;
  progressBarColor: string;
  isPredicted: boolean;
}

export interface ModelHyperparams {
  learningRate: number;
  hiddenSize: number;
  epochs: number;
  activation: 'relu' | 'sigmoid' | 'tanh';
}

export interface EpochLog {
  epoch: number;
  loss: number;
  accuracy: number;
}

export interface NeuralWeights {
  W1: number[][]; // [4][hiddenSize]
  b1: number[];   // [hiddenSize]
  W2: number[][]; // [hiddenSize][3]
  b2: number[];   // [3]
}

export interface ForwardPassTrace {
  inputRaw: [number, number, number, number]; // [sepalLength, sepalWidth, petalLength, petalWidth]
  inputNormalized: [number, number, number, number];
  hiddenZ: number[]; // weighted sum before activation
  hiddenA: number[]; // hidden activation values
  outputZ: number[]; // raw logits before softmax
  outputSoftmax: number[]; // softmax probabilities [setosa, versicolor, virginica]
  predictedSpecies: IrisSpecies;
  confidences: PredictionConfidence[];
}
