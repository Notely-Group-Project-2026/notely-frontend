// Mirrors app/schemas/analysis.py in notely-backend.
export type NotePrediction = {
  label: string;
  confidence: number;
};

export type AnalysisResponse = {
  analysis_mode: "single_note";
  predictions: NotePrediction[];
};
