/**
 * Page content, kept true to the repository README and to the training notebook.
 * Update `status` values and `detector` numbers as the project moves on.
 */
export type State = 'done' | 'now' | 'planned'
export const stateLabel: Record<State, string> = { done: 'Done', now: 'In progress', planned: 'Planned' }

export const repo = 'https://github.com/shuvosinghpartho/megaMind'

export const modules = [
  { id: 'encoder', name: 'Image encoder', state: 'now' as State, role: 'The agent’s visual cortex. Finds the buttons and icons that matter in each frame of a screen recording.', input: 'Video frames', output: 'UI elements' },
  { id: 'stm', name: 'Short-term memory', state: 'planned' as State, role: 'A temporary buffer for actions seen in a recording but not yet confirmed.', input: 'UI elements and actions', output: 'Candidate clusters' },
  { id: 'gate', name: 'Growth-check gate', state: 'planned' as State, role: 'Promotes only cohesive, repeated action clusters. Noise and one-off mistakes stay out.', input: 'Candidate clusters', output: 'Verified skills' },
  { id: 'ltm', name: 'Long-term memory', state: 'planned' as State, role: 'Permanent skills, stored as Big Trees (compound tasks) and shared Small Trees (atomic skills) joined by graph edges.', input: 'Verified skills', output: 'Reusable skill trees' },
  { id: 'root', name: 'Parent tree', state: 'planned' as State, role: 'The system’s base knowledge. It starts minimal and grows as skills are learned.', input: 'New skill trees', output: 'One lookup point' },
  { id: 'gc', name: 'Garbage collector', state: 'planned' as State, role: 'Reference counting and time decay remove orphaned skills and weak edges, so memory stays small.', input: 'Counts and last use', output: 'A pruned graph' },
]

export const stages = [
  { id: 'observe', name: 'Observe', text: 'The agent watches a screen recording of a person doing a task.' },
  { id: 'perceive', name: 'Perceive', text: 'The encoder picks out the buttons and icons in each frame.' },
  { id: 'buffer', name: 'Buffer', text: 'The sequence of actions is written to short-term memory.' },
  { id: 'verify', name: 'Verify', text: 'The growth-check gate looks for a cluster that repeats and holds together.' },
  { id: 'consolidate', name: 'Consolidate', text: 'Verified clusters become skills in long-term memory, linked by graph edges.' },
  { id: 'reuse', name: 'Reuse', text: 'A new task that shares a step points to the skill already stored.' },
  { id: 'prune', name: 'Prune', text: 'Orphaned skills and decayed edges are collected and removed.' },
  { id: 'execute', name: 'Execute', text: 'The agent replays the learned skill across applications.' },
]

export const roadmap = [
  { phase: 'Phase 1', title: 'Base knowledge', steps: [
    { n: 1, name: 'Data collection', text: 'Screenshots of varied interfaces, focused on icons, buttons and clickable items', state: 'done' as State },
    { n: 2, name: 'Annotation', text: 'Bounding boxes and labels, exported in YOLO format', state: 'done' as State },
    { n: 3, name: 'Model training', text: 'A lightweight detector that finds clickable areas when layouts change', state: 'now' as State },
  ] },
  { phase: 'Phase 2', title: 'Memory architecture', steps: [
    { n: 4, name: 'Short and long-term memory', text: 'Both branches built under the parent tree', state: 'planned' as State },
    { n: 5, name: 'Growth-check gate', text: 'Filter noise and promote repeated, cohesive actions', state: 'planned' as State },
  ] },
  { phase: 'Phase 3', title: 'Integration', steps: [
    { n: 6, name: 'Big and Small Tree logic', text: 'Map compound tasks to atomic skills with directed graphs', state: 'planned' as State },
    { n: 7, name: 'Garbage collection', text: 'Reference counting and memory decay', state: 'planned' as State },
    { n: 8, name: 'Agent integration', text: 'Watch a recording, extract actions and execute them', state: 'planned' as State },
  ] },
]

/** Measured in the training notebook: YOLOv10n, 100 epochs, held-out test split. */
export const detector = {
  map50: '91.4%',
  map5095: '90.9%',
  precision: '88.4%',
  recall: '82.4%',
  weights: '5.9 MB',
  classes: 100,
  testImages: 187,
}

export const checks = [
  { name: 'Repetition', question: 'Has this cluster been seen enough times?', param: 'min_repetitions' },
  { name: 'Cohesion', question: 'Do the sightings share order, context and targets?', param: 'cohesion_threshold' },
  { name: 'Relevance', question: 'Do the actions touch task-relevant elements?', param: 'min_relevant_ratio' },
  { name: 'Persistence', question: 'Is it stable over time, not a one-off burst?', param: 'time_window' },
]

export const evaluation = [
  { area: 'Perception', metric: 'mAP, precision and recall on unseen layouts and apps', phase: '1' },
  { area: 'Forgetting', metric: 'Success on old skills after learning new ones', phase: '2 and 3' },
  { area: 'Reuse', metric: 'Improvement on new tasks that share sub-skills', phase: '3' },
  { area: 'Gate quality', metric: 'Share of noisy actions wrongly promoted', phase: '2' },
  { area: 'Efficiency', metric: 'Memory size over time, with and without pruning', phase: '3' },
  { area: 'End to end', metric: 'Task success across apps and after layout changes', phase: '3' },
]

export const questions = [
  { q: 'What counts as cohesive and repeated?', a: 'The similarity metric, the minimum number of repetitions and the time window are still to be chosen.' },
  { q: 'How are actions represented?', a: 'Clicks, typing and scrolling have to be extracted from raw video and stored in a tree node.' },
  { q: 'What is an element, beyond where it is?', a: 'A detector gives a position. Reusing a skill also needs identity, from icon semantics, text or an embedding.' },
  { q: 'How does a skill survive a redesign?', a: 'It has to stay valid when a button moves, changes colour or is renamed.' },
  { q: 'How fast should memory decay?', a: 'Edges must fade without losing knowledge that is useful but rare.' },
  { q: 'Which encoder?', a: 'YOLO nano alone or with a separate attention module, weighed against model size.' },
]

export const faq = [
  { question: 'How is this different from fine-tuning a model on each new task?', answer: 'Fine-tuning changes shared weights, which can overwrite earlier skills. MEGAMIND keeps perception fixed and stores new skills as separate trees in memory, so adding one does not alter the others.' },
  { question: 'Why separate Big Trees and Small Trees?', answer: 'Compound tasks are often built from the same atomic skills. Storing those once and referencing them avoids duplication and makes reuse and pruning a matter of counting references.' },
  { question: 'What happens to skills that are rarely used?', answer: 'Unused graph edges decay, and Small Trees with no references are deleted. Protecting useful but rare skills is still an open question.' },
  { question: 'Can I run it today?', answer: 'Only the Phase 1 perception module: detector training and inference. Short-term memory, long-term memory and the gate are planned for Phase 2.' },
]

export const comparison = [
  { aspect: 'Adding a skill', fineTuning: 'Retrain on old and new data', rpa: 'Record a new script', vlm: 'Prompt again each time', megamind: 'Grow a new tree' },
  { aspect: 'Old skills', fineTuning: 'Can be overwritten', rpa: 'Kept until the UI changes', vlm: 'No persistent memory', megamind: 'Kept in separate branches' },
  { aspect: 'A moved button', fineTuning: 'Needs new training data', rpa: 'Script breaks', vlm: 'Re-reads the screen', megamind: 'Looks for the element type' },
  { aspect: 'Memory size', fineTuning: 'Fixed by model weights', rpa: 'Grows with every script', vlm: 'Held in the cloud', megamind: 'Bounded by pruning' },
]

/** Where the design is meant to be useful. None of these are shipped yet. */
export const useCases = [
  { id: 'posting', title: 'Publishing across apps', problem: 'The same draft, attach and publish routine, repeated on several web and desktop apps every day.', approach: 'One recording per task, with shared steps such as logging in and typing stored once and reused.' },
  { id: 'legacy', title: 'Old desktop software', problem: 'Tools with no API, no scripting interface and custom-drawn controls.', approach: 'The encoder is meant to find buttons and icons from pixels, without selectors or accessibility APIs.' },
  { id: 'accessibility', title: 'Assistive automation', problem: 'Long, multi-window routines are tiring or painful for people with motor impairments.', approach: 'Record the routine, let the agent learn it, then start it with a single command.' },
  { id: 'qa', title: 'Testing after a redesign', problem: 'Scripts tied to selectors or coordinates fail when the design shifts.', approach: 'Skills are meant to follow the type of element, so a moved button is still the same step.' },
]

export const stack = [
  { part: 'Annotation', tool: 'Roboflow', why: 'Bounding boxes exported in YOLO format' },
  { part: 'Detection', tool: 'YOLO nano', why: 'Small and fast enough to run on a laptop' },
  { part: 'Framework', tool: 'PyTorch', why: 'Training and inference' },
  { part: 'Memory graph', tool: 'NetworkX prototype', why: 'Directed graphs for Big and Small Trees' },
  { part: 'Language', tool: 'Python', why: 'One codebase across all three phases' },
]

export const dataModel = `@dataclass
class Action:
    kind: str          # "click" | "type" | "scroll"
    target: str        # element label or embedding id

@dataclass
class SmallTree:
    name: str          # "Login"
    actions: list[Action]
    ref_count: int = 0

@dataclass
class BigTree:
    name: str          # "FB Post"
    context: str       # "web" | "app"
    skills: list[str]  # names of SmallTrees`

export const problems = [
  { id: 'forgetting', title: 'Catastrophic forgetting', problem: 'Training a model on a new task can overwrite what it already knew.', response: 'MEGAMIND is designed to add a new skill as a new tree and leave existing trees alone.' },
  { id: 'rigidity', title: 'Brittle automation', problem: 'Scripts and many UI agents break when a button moves or a layout changes.', response: 'The encoder is meant to look for buttons and icons, not fixed coordinates.' },
  { id: 'bloat', title: 'Memory bloat', problem: 'Keeping every low-level detail makes a continual learner too heavy for small devices.', response: 'Shared Small Trees avoid duplicates, and pruning is designed to remove what is no longer used.' },
]
