export enum ProblemType {
  POINT_ON_CIRCLE = 'POINT_ON_CIRCLE', // Section 8
  VALUE_AND_QUADRANT = 'VALUE_AND_QUADRANT', // Section 9
}

export interface TrigRatios {
  sin: string;
  cos: string;
  tan: string;
  csc: string;
  sec: string;
  cot: string;
}

export interface Step {
  title: string;
  content: string;
  math?: string;
}

export interface Problem {
  id: string;
  type: ProblemType;
  givenText: string;
  givenData: any; // Coordinate or { value: string, function: string, quadrant: string }
  ratios: TrigRatios;
  steps: Step[];
}
