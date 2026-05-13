import { Problem, ProblemType } from './types';

export const problems: Problem[] = [
  {
    id: 'sec8-ex1',
    type: ProblemType.POINT_ON_CIRCLE,
    givenText: 'Given the point (-5, 12) is on the terminal side of θ',
    givenData: { x: -5, y: 12 },
    ratios: {
      sin: '12/13',
      cos: '-5/13',
      tan: '-12/5',
      csc: '13/12',
      sec: '-13/5',
      cot: '-5/12',
    },
    steps: [
      {
        title: 'Step 1: Find r',
        content: 'Find the radius / distance from origin using the Pythagorean theorem.',
        math: 'r = \\sqrt{x^2 + y^2} = \\sqrt{(-5)^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13',
      },
      {
        title: 'Step 2: Identify x, y, and r',
        content: 'We have x = -5, y = 12, and we just found r = 13.',
      },
      {
        title: 'Step 3: Apply definitions',
        content: 'Use the ratios: sin θ = y/r, cos θ = x/r, tan θ = y/x, and their reciprocals.',
      },
    ],
  },
  {
    id: 'sec8-ex2',
    type: ProblemType.POINT_ON_CIRCLE,
    givenText: 'Given the point (-48, 55) is on the terminal side of θ',
    givenData: { x: -48, y: 55 },
    ratios: {
      sin: '55/73',
      cos: '-48/73',
      tan: '-55/48',
      csc: '73/55',
      sec: '-73/48',
      cot: '-48/55',
    },
    steps: [
      {
        title: 'Step 1: Find r',
        content: 'Calculate distance from origin.',
        math: 'r = \\sqrt{(-48)^2 + 55^2} = \\sqrt{2304 + 3025} = \\sqrt{5329} = 73',
      },
      {
        title: 'Step 2: Define Values',
        content: 'x = -48, y = 55, r = 73',
      },
      {
        title: 'Step 3: Calculate Ratios',
        content: 'sin θ = 55/73, cos θ = -48/73, tan θ = 55/-48 = -55/48, etc.',
      },
    ],
  },
  {
    id: 'sec9-ex1',
    type: ProblemType.VALUE_AND_QUADRANT,
    givenText: 'Given cos θ = 1/7 and θ is in Quadrant IV',
    givenData: { func: 'cos', value: '1/7', quadrant: 'IV' },
    ratios: {
      sin: '-4√3/7',
      cos: '1/7',
      tan: '-4√3',
      csc: '-7/(4√3) = -7√3/12',
      sec: '7',
      cot: '-1/(4√3) = -√3/12',
    },
    steps: [
      {
        title: 'Step 1: Using Pythagorean Identity',
        content: 'Substitute the known ratio into sin²θ + cos²θ = 1.',
        math: 'sin^2\\theta + (1/7)^2 = 1 \\implies sin^2\\theta + 1/49 = 1 \\implies sin^2\\theta = 48/49',
      },
      {
        title: 'Step 2: Solve for magnitude',
        content: 'Take the square root to find the magnitude of sin θ.',
        math: '|sin \\theta| = \\sqrt{48/49} = \\sqrt{16 \\cdot 3}/7 = 4\\sqrt{3}/7',
      },
      {
        title: 'Step 3: Determine sign',
        content: 'In Quadrant IV, sin θ is negative (ASTC rule).',
        math: 'sin \\theta = -4\\sqrt{3}/7',
      },
      {
        title: 'Step 4: Find remaining ratios',
        content: 'Use tan θ = sin θ / cos θ and reciprocals.',
      },
    ],
  },
  {
    id: 'sec9-ex2',
    type: ProblemType.VALUE_AND_QUADRANT,
    givenText: 'Given sin θ = 3/8 and θ is in Quadrant II',
    givenData: { func: 'sin', value: '3/8', quadrant: 'II' },
    ratios: {
      sin: '3/8',
      cos: '-√55/8',
      tan: '-3/√55 = -3√55/55',
      csc: '8/3',
      sec: '-8/√55 = -8√55/55',
      cot: '-√55/3',
    },
    steps: [
      {
        title: 'Step 1: Pythagorean Identity',
        content: 'sin²θ + cos²θ = 1',
        math: '(3/8)^2 + cos^2\\theta = 1 \\implies 9/64 + cos^2\\theta = 1 \\implies cos^2\\theta = 55/64',
      },
      {
        title: 'Step 2: Solve for magnitude',
        content: 'Find magnitude of cos θ.',
        math: '|cos \\theta| = \\sqrt{55/64} = \\sqrt{55}/8',
      },
      {
        title: 'Step 3: Determine sign',
        content: 'In Quadrant II, cos θ is negative.',
        math: 'cos \\theta = -\\sqrt{55}/8',
      },
      {
        title: 'Step 4: Complete ratios',
        content: 'tan θ = (3/8) / (-√55/8) = -3/√55',
      },
    ],
  },
];
