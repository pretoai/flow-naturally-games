
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface CognitiveMetricsData {
  memoryScore: number;
  problemSolving: number;
  attentionSpan: number;
  brainAge: number;
}

interface CognitiveMetricsProps {
  metrics: CognitiveMetricsData;
  isHighContrast: boolean;
}

export const CognitiveMetrics: React.FC<CognitiveMetricsProps> = ({ metrics, isHighContrast }) => {
  return (
    <Card className={`${isHighContrast ? 'bg-white text-black border-2 border-black' : ''}`}>
      <CardHeader>
        <CardTitle className="text-2xl">Cognitive Health Metrics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Memory Flow Score */}
          <div className="space-y-3">
            <div className="text-lg font-semibold">Memory Flow Score</div>
            <div className="text-3xl font-bold text-primary">{metrics.memoryScore}%</div>
            <Progress value={metrics.memoryScore} className="h-3" />
            <div className="text-base text-green-600">↗️ Improving!</div>
          </div>

          {/* Problem Solving Flow */}
          <div className="space-y-3">
            <div className="text-lg font-semibold">Problem Solving Flow</div>
            <div className="text-3xl font-bold text-primary">{metrics.problemSolving}%</div>
            <Progress value={metrics.problemSolving} className="h-3" />
            <div className="text-base text-blue-600">🧩 Strong flow!</div>
          </div>

          {/* Attention Flow Span */}
          <div className="space-y-3">
            <div className="text-lg font-semibold">Attention Flow Span</div>
            <div className="text-3xl font-bold text-primary">{metrics.attentionSpan}%</div>
            <Progress value={metrics.attentionSpan} className="h-3" />
            <div className="text-base text-purple-600">🎯 Focused flow!</div>
          </div>

          {/* Brain Flow Age */}
          <div className="space-y-3">
            <div className="text-lg font-semibold">Brain Flow Age</div>
            <div className="text-3xl font-bold text-primary">{metrics.brainAge}</div>
            <div className="text-base text-orange-600">🧠 Years younger!</div>
            <div className="text-sm text-gray-600">
              Your brain is flowing like someone {metrics.brainAge} years old
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
