import { Card, CardContent, CardDescription } from "@/components/ui/card";
import type { NotePrediction } from "@/types/analysis";

type PredictionResultProps = {
  predictions: NotePrediction[];
};

const formatLabel = (label: string) =>
  label === "SILENCE" ? "Silence" : label;

const formatPercent = (confidence: number) =>
  `${(confidence * 100).toFixed(1)}%`;

export function PredictionResult({ predictions }: PredictionResultProps) {
  const [top, ...alternatives] = predictions;

  if (!top) return null;

  return (
    <Card className="w-full text-left">
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <CardDescription>Detected note</CardDescription>
            <p className="text-5xl font-semibold tracking-tight">
              {formatLabel(top.label)}
            </p>
          </div>
          <p className="text-2xl font-medium tabular-nums">
            {formatPercent(top.confidence)}
          </p>
        </div>

        {alternatives.length > 0 && (
          <ul className="flex flex-col gap-2">
            {alternatives.map(({ label, confidence }) => (
              <li key={label} className="flex flex-col gap-1">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{formatLabel(label)}</span>
                  <span className="tabular-nums">
                    {formatPercent(confidence)}
                  </span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${confidence * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}

        <CardDescription className="text-xs">
          Confidence is the model&apos;s score, not a measured accuracy.
        </CardDescription>
      </CardContent>
    </Card>
  );
}
