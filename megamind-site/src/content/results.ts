/**
 * Everything the Results section shows. Every number here comes from the model report
 * (Model_Report.zip, 25 Dec 2026): saved weights measured on the train, validation and
 * test splits, plus the per-epoch training logs. Percentages are written as 0 to 100.
 */

export interface Row { label: string; v: number | null; note?: string; /** The row the headline number comes from. */ key?: boolean }
export interface Bar { label: string; v: number; us?: boolean; note?: string }
export interface Curve { title: string; ys: number[]; xs: [string, string]; note: string }
export interface Compare { title: string; rows: Bar[]; note?: string }

export interface Result {
  id: string
  /** Short label on the tab. */
  tab: string
  step: number
  name: string
  build: string
  group: 'prompt' | 'screen'
  params: string
  /** What it does, in one sentence a judge can follow. */
  role: string
  input: string
  output: string
  question: string
  metric: string
  headline: number
  /** Which data the headline was measured on. */
  on: string
  /** The same score on every split, so the gap between train and test is visible. */
  rows: Row[]
  stats: { k: string; v: string }[]
  curve?: Curve
  compares: Compare[]
  data: { k: string; v: string }[]
  reading: string
  notes: string[]
}

export const results: Result[] = [
  {
    id: 'tagger',
    tab: 'Understand the prompt',
    step: 1,
    name: 'MegaMindTagger',
    build: 'Transformer + character CNN',
    group: 'prompt',
    params: '4.09M',
    role: 'Reads what the user typed and marks the tasks, apps and details in it, in English, Banglish and Bangla.',
    input: 'Typed prompt',
    output: 'Tasks, apps, details',
    question: 'Does it understand what the user asked for?',
    metric: 'Whole sentence right',
    headline: 90.5,
    on: 'test, 3,398 sentences',
    rows: [
      { label: 'Train', v: 98.3 },
      { label: 'Validation', v: 91.5 },
      { label: 'Test', v: 90.5, key: true },
    ],
    stats: [
      { k: 'Task tags right', v: '98.3%' },
      { k: 'Detail tags right', v: '98.9%' },
      { k: 'Action and app both right', v: '94.7%' },
      { k: 'Everything exact', v: '85.3%' },
      { k: 'Detail F1', v: '0.927' },
      { k: 'Speed on a CPU', v: '4 ms' },
    ],
    curve: {
      title: 'Validation score at every epoch',
      ys: [18.3, 46.9, 63.3, 70.2, 75.5, 79.2, 81.0, 82.5, 83.5, 84.8, 85.5, 86.9, 87.7, 87.7, 88.6, 89.5, 90.0, 90.3, 90.8, 91.2, 91.4, 91.3, 91.3, 91.5, 91.5],
      xs: ['Epoch 1', 'Epoch 25'],
      note: 'Whole sentence right, %',
    },
    compares: [
      {
        title: 'Action and app right, by language (test)',
        rows: [
          { label: 'Bangla', v: 97.2, note: '107 prompts' },
          { label: 'Banglish', v: 97.0, note: '1,003 prompts' },
          { label: 'English', v: 93.8, note: '2,194 prompts' },
          { label: 'Mixed', v: 89.3, note: '112 prompts' },
        ],
      },
    ],
    data: [
      { k: 'Sentences', v: '65,258' },
      { k: 'Actions', v: '218' },
      { k: 'Train / val / test', v: '58,555 / 3,287 / 3,416' },
      { k: 'Trained from', v: 'Scratch, 25 epochs, 29 min' },
    ],
    reading: 'A sentence counts only if every tag in it is right. Task and detail tags are scored one word at a time, so they read higher. The full output adds the rules that turn tags into actions. Train, validation and test share no sentence.',
    notes: [
      'Real sentences from Amazon MASSIVE are harder: 67.8% exact, against 96.4% for template sentences.',
      'After a first test run (93.0% action and app, 82.7% exact), rules and one label convention were fixed from the test errors. The weights did not change.',
    ],
  },
  {
    id: 'ranker',
    tab: 'Pick the skill',
    step: 2,
    name: 'Skill ranker',
    build: 'N-gram embedding + linear layer',
    group: 'prompt',
    params: '4.21M',
    role: 'Chooses which saved skill best matches the prompt, so a known task is replayed instead of worked out again.',
    input: 'Prompt',
    output: 'The matching skill',
    question: 'Does it pick the right saved skill for a prompt?',
    metric: 'Right skill first',
    headline: 86.5,
    on: 'test, 37 prompts',
    rows: [
      { label: 'Train (1,500 sample)', v: 99.7 },
      { label: 'Validation', v: null, note: 'Score not recorded' },
      { label: 'Test', v: 86.5, key: true },
    ],
    stats: [
      { k: 'Right skill in top 3', v: '100%' },
      { k: 'OmniACT test, first pick', v: '83.3%' },
      { k: 'OmniACT test, top 3', v: '95.0%' },
      { k: 'Skills it knows', v: '251' },
      { k: 'Training sentences', v: '14,275' },
      { k: 'Epochs', v: '12' },
    ],
    compares: [
      {
        title: 'First pick right, on four prompt sets',
        rows: [
          { label: 'Hand-written test', v: 86.5, note: '37 prompts' },
          { label: 'OmniACT test', v: 83.3, note: '60 prompts' },
          { label: 'Larger list, validation', v: 82.5, note: '57 prompts' },
          { label: 'Larger list, test', v: 73.7, note: '57 prompts' },
        ],
      },
    ],
    data: [
      { k: 'Skills in training', v: '251' },
      { k: 'Prompt sources', v: 'Skill examples + OmniACT (MIT)' },
      { k: 'Hand-written prompts', v: '74, half validation, half test' },
      { k: 'Optimiser', v: 'Adam, lr 0.01' },
    ],
    reading: 'First pick is how often the top-ranked skill is the right one. Top 3 allows three guesses. OmniACT sentences about the same task are kept in one split, so no near copy sits in both train and test.',
    notes: [
      'The app holds 288 skills but this model knows 251, so it works together with rules and text matching, not alone.',
      'The larger list includes prompts added after training, which is why it scores lower.',
      'Each test set is small, 37 to 60 prompts.',
    ],
  },
  {
    id: 'detector',
    tab: 'Find the elements',
    step: 3,
    name: 'YOLO11s',
    build: 'YOLO11 small, page only',
    group: 'screen',
    params: '9.4M',
    role: 'Draws a box around every button, input field and card on the page.',
    input: 'Screenshot',
    output: 'Boxes',
    question: 'Can it find every element on a real screen?',
    metric: 'mAP@0.5',
    headline: 87.1,
    on: 'test, 30 screenshots',
    rows: [
      { label: 'Train', v: 92.0 },
      { label: 'Validation', v: 86.0 },
      { label: 'Test', v: 87.1, key: true },
    ],
    stats: [
      { k: 'mAP@0.5:0.95', v: '54.3%' },
      { k: 'Precision', v: '89.2%' },
      { k: 'Recall', v: '81.4%' },
      { k: 'Training time', v: '1.34 h' },
      { k: 'Stopped at', v: 'Epoch 63 of 80' },
      { k: 'Image size', v: '1024 px' },
    ],
    curve: {
      title: 'Validation score at every epoch',
      ys: [49.3, 56.1, 59.5, 46.9, 52.8, 43.5, 62.5, 65.6, 52.4, 60.8, 72.6, 75.2, 77.4, 75.6, 65.5, 77.6, 80.1, 77.3, 77.4, 75.5, 80.5, 80.9, 80.8, 81.3, 83.5, 83.0, 83.2, 82.2, 82.8, 83.6, 85.1, 84.9, 78.7, 85.9, 82.3, 81.9, 83.7, 86.0, 84.1, 84.5, 83.1, 83.8, 85.7, 86.1, 84.4, 84.3, 84.4, 86.2, 85.8, 85.2, 84.1, 84.1, 84.7, 84.7, 84.6, 83.5, 84.3, 84.3, 84.0, 83.7, 84.9, 85.8, 86.0],
      xs: ['Epoch 1', 'Epoch 63'],
      note: 'mAP@0.5, %. The best epoch, 38, was kept.',
    },
    compares: [
      {
        title: 'Test score for each element type',
        rows: [
          { label: 'Card', v: 98.4, note: '113 boxes' },
          { label: 'Button', v: 83.5, note: '750 boxes' },
          { label: 'Input', v: 79.5, note: '37 boxes' },
        ],
      },
      {
        title: 'Two versions, same page-only test images',
        rows: [
          { label: 'First, full screenshot', v: 86.7 },
          { label: 'Final, page only', v: 87.1, us: true },
        ],
      },
    ],
    data: [
      { k: 'Screenshots', v: '191 after 45 duplicates removed' },
      { k: 'Boxes', v: '10,198' },
      { k: 'Train / val / test', v: '130 / 31 / 30 images' },
      { k: 'Apps', v: 'Facebook, Finder, Maps, WhatsApp, YouTube' },
    ],
    reading: 'A box is right when it overlaps the true element enough. mAP@0.5 is the share found at that overlap, and mAP@0.5:0.95 asks the same under much stricter overlaps. Each app was split on its own, so every app appears in train, validation and test.',
    notes: [
      'The test set is 30 screenshots, so a gap of one or two points between versions means little.',
      'The browser address bar was cropped out, leaving only the page.',
      'Training started from COCO weights, then trained on these screenshots.',
    ],
  },
  {
    id: 'type',
    tab: 'Tell what each element is',
    step: 4,
    name: 'TypeNet v2',
    build: 'Small CNN',
    group: 'screen',
    params: '0.84M',
    role: 'Looks inside each box and says whether it is an icon, a button, an input, text or something else.',
    input: 'Cropped box',
    output: 'Element type',
    question: 'Does it know what kind of element it is looking at?',
    metric: 'Right type on real screenshots',
    headline: 91.5,
    on: 'real set B, 82 crops',
    rows: [
      { label: 'Train', v: 99.98 },
      { label: 'Validation', v: 99.4 },
      { label: 'Test, drawn crops', v: 99.5 },
      { label: 'Real screenshots, set A', v: 97.8, note: '136 crops' },
      { label: 'Real screenshots, set B', v: 91.5, note: '82 crops', key: true },
    ],
    stats: [
      { k: 'Parameters', v: '0.84M' },
      { k: 'Epochs', v: '30' },
      { k: 'Training time', v: '36 min' },
      { k: 'Classes', v: 'Icon, button, input, text, other' },
    ],
    compares: [
      {
        title: 'Version 1 against version 2, on real screenshots',
        rows: [
          { label: 'v1, set A', v: 94.1 },
          { label: 'v2, set A', v: 97.8, us: true },
          { label: 'v1, set B', v: 90.2 },
          { label: 'v2, set B', v: 91.5, us: true },
        ],
      },
    ],
    data: [
      { k: 'Drawn crops', v: '30,000' },
      { k: 'Train / val / test', v: '25,000 / 2,500 / 2,500' },
      { k: 'Real crops, labelled by hand', v: '136 + 82' },
      { k: 'Val and test use', v: 'Unseen icons, screenshots and fonts' },
    ],
    reading: 'Most training crops were drawn by a program, so the 99.5% on drawn crops flatters the model. Set A is real screenshots that were used to find and fix mistakes. Set B was never used for that, which makes it the fair number.',
    notes: [
      'The honest score is set B, 91.5%, not the 99.5% on drawn crops.',
      'Set A went from 94.1% to 97.8%, but mistakes seen there were fixed, so set B is the one to trust.',
    ],
  },
  {
    id: 'icon',
    tab: 'Name the icon',
    step: 5,
    name: 'IconNet',
    build: 'Two small CNNs, averaged',
    group: 'screen',
    params: '2 × 0.86M',
    role: 'Says which of 81 icons a box shows, such as Search, Home or Settings, by averaging two small CNNs.',
    input: 'Icon crop',
    output: 'Icon name',
    question: 'Once an icon is found, does it get the right name?',
    metric: 'Right name first',
    headline: 88.8,
    on: 'test, 392 icons',
    rows: [
      { label: 'Train', v: 100 },
      { label: 'Validation', v: 91.2 },
      { label: 'Test', v: 88.8, key: true },
      { label: 'Test, screenshots only', v: 87.0 },
    ],
    stats: [
      { k: 'Right name in top 3', v: '93.9%' },
      { k: 'Icon names', v: '81' },
      { k: 'Epochs', v: '80' },
      { k: 'Last CNN trained in', v: '260 s' },
    ],
    curve: {
      title: 'Validation score while training',
      ys: [27.8, 67.1, 68.9, 82.3, 86.5, 88.1, 90.3, 90.3],
      xs: ['Epoch 10', 'Epoch 80'],
      note: 'Right name first, %, measured every 10 epochs.',
    },
    compares: [
      {
        title: 'Five approaches, tested on the same 392 icons',
        rows: [
          { label: 'HOG + logistic regression', v: 73.2 },
          { label: 'ResNet-style CNN', v: 84.2 },
          { label: 'Small CNN, first', v: 84.9 },
          { label: 'Small CNN + ResNet average', v: 85.5 },
          { label: 'Small CNN, new augmentation', v: 87.0 },
          { label: 'Two small CNNs averaged (final)', v: 88.8, us: true },
        ],
        note: 'The final model was chosen on validation, not test.',
      },
    ],
    data: [
      { k: 'Icon images', v: '2,805 after 118 copies removed' },
      { k: 'Train / val / test', v: '1,960 / 453 / 392' },
      { k: 'Sources', v: 'App screenshots and icon libraries' },
      { k: 'Split by', v: 'Drawing: all colours and flips stay together' },
    ],
    reading: 'Right name first is how often the first guess is the correct icon. Top 3 allows three guesses. Every colour or flipped version of one drawing sits in the same split, so the test icons are drawings the model has not seen.',
    notes: [
      '100% on train against 88.8% on test shows the model fits its training icons closely. More real icons would help.',
      'Icons cut from real screenshots are the harder case: 87.0% on those alone, against 88.8% on every test icon.',
    ],
  },
]

/** Ready-made models the app also uses. We did not train these. */
export const borrowed = [
  { name: 'Apple Vision OCR', does: 'Reads the text on the screen.' },
  { name: 'Apple Foundation Model', does: 'Runs inside the Mac and picks the next step in apps and sites it has not seen.' },
  { name: 'Gemini API', does: 'Handles hard or multi-step prompts. It receives text only, never the screenshot.' },
  { name: 'COCO YOLO11s weights', does: 'The starting point the screen detector was trained from.' },
]

/** Estimated input tokens for one task: finding a Search button in a 1,366 × 768 screenshot. */
export const tokens = {
  task: 'Find one Search button in a 1,366 × 768 screenshot',
  axisMax: 1500,
  ticks: [0, 500, 1000, 1500],
  others: [
    { model: 'ChatGPT (GPT-4o)', lo: 1100, hi: 1500 },
    { model: 'Gemini 2.5 Flash', lo: 258, hi: 1000 },
    { model: 'DeepSeek Vision', lo: 500, hi: 1024 },
    { model: 'Claude Sonnet', lo: 1000, hi: 1500 },
    { model: 'Grok Vision', lo: 1000, hi: 1500 },
  ],
  us: { model: 'MegaMind', how: 'YOLO11s, on the device' },
}

export function range(lo: number, hi: number): string {
  return `${lo.toLocaleString('en-US')} – ${hi.toLocaleString('en-US')}`
}

export function pct(v: number | null): string {
  if (v == null) return 'Not recorded'
  if (v === 100) return '100%'
  return `${v.toFixed(v > 99.9 ? 2 : 1)}%`
}
