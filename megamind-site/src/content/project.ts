/**
 * Page content in English and Bangla. Text is short on purpose: a visitor should get the point in a glance.
 * Every `{ en, bn }` pair is shown by `tr()` from '@/i18n'.
 */
import type { Tx } from '@/i18n'

export type State = 'done'
export const stateLabel: Record<State, Tx> = { done: { en: 'Done', bn: 'সম্পন্ন' } }

export const repo = 'https://github.com/shuvosinghpartho/megaMind'

export const modules = [
  { id: 'encoder', name: { en: 'Image encoder', bn: 'ইমেজ এনকোডার' }, state: 'done' as State, role: { en: 'Finds every button, input and icon on the screen and names it.', bn: 'স্ক্রিনের প্রতিটি বাটন, ইনপুট আর আইকন খুঁজে বের করে নাম দেয়।' }, input: { en: 'Video frames', bn: 'ভিডিও ফ্রেম' }, output: { en: 'UI elements', bn: 'UI এলিমেন্ট' } },
  { id: 'stm', name: { en: 'Short-term memory', bn: 'শর্ট-টার্ম মেমোরি' }, state: 'done' as State, role: { en: 'Holds what it just saw until it is confirmed.', bn: 'যা দেখেছে তা যাচাই না হওয়া পর্যন্ত ধরে রাখে।' }, input: { en: 'Elements and actions', bn: 'এলিমেন্ট ও অ্যাকশন' }, output: { en: 'Candidates', bn: 'প্রার্থী ক্লাস্টার' } },
  { id: 'gate', name: { en: 'Growth-check gate', bn: 'গ্রোথ-চেক গেট' }, state: 'done' as State, role: { en: 'Lets only repeated, consistent steps through.', bn: 'শুধু বারবার ঘটা, সামঞ্জস্যপূর্ণ ধাপ ঢুকতে দেয়।' }, input: { en: 'Candidates', bn: 'প্রার্থী' }, output: { en: 'Verified skills', bn: 'যাচাই করা স্কিল' } },
  { id: 'ltm', name: { en: 'Long-term memory', bn: 'লং-টার্ম মেমোরি' }, state: 'done' as State, role: { en: 'Keeps skills as Big Trees and shared Small Trees.', bn: 'স্কিল রাখে বড় গাছ আর শেয়ার করা ছোট গাছ হিসেবে।' }, input: { en: 'Verified skills', bn: 'যাচাই করা স্কিল' }, output: { en: 'Skill trees', bn: 'স্কিল ট্রি' } },
  { id: 'root', name: { en: 'Parent tree', bn: 'প্যারেন্ট ট্রি' }, state: 'done' as State, role: { en: 'One place to look every skill up.', bn: 'সব স্কিল খোঁজার একটাই জায়গা।' }, input: { en: 'New trees', bn: 'নতুন ট্রি' }, output: { en: 'One lookup', bn: 'একটি লুকআপ' } },
  { id: 'gc', name: { en: 'Garbage collector', bn: 'গার্বেজ কালেক্টর' }, state: 'done' as State, role: { en: 'Prunes skills nobody uses, so memory stays small.', bn: 'কেউ ব্যবহার করে না এমন স্কিল ছেঁটে ফেলে, তাই মেমোরি ছোট থাকে।' }, input: { en: 'Counts and last use', bn: 'গণনা ও শেষ ব্যবহার' }, output: { en: 'A pruned graph', bn: 'ছাঁটা গ্রাফ' } },
]

export const stages = [
  { id: 'observe', name: { en: 'Observe', bn: 'দেখে' }, text: { en: 'Watches a screen recording.', bn: 'স্ক্রিন রেকর্ডিং দেখে।' } },
  { id: 'perceive', name: { en: 'Perceive', bn: 'চেনে' }, text: { en: 'Finds every button and icon.', bn: 'প্রতিটি বাটন ও আইকন খুঁজে পায়।' } },
  { id: 'buffer', name: { en: 'Buffer', bn: 'জমায়' }, text: { en: 'Notes the steps in short-term memory.', bn: 'ধাপগুলো শর্ট-টার্ম মেমোরিতে লিখে রাখে।' } },
  { id: 'verify', name: { en: 'Verify', bn: 'যাচাই করে' }, text: { en: 'Keeps only what repeats.', bn: 'যা বারবার ঘটে শুধু তা রাখে।' } },
  { id: 'consolidate', name: { en: 'Store', bn: 'সংরক্ষণ করে' }, text: { en: 'Saves it as a skill tree.', bn: 'স্কিল ট্রি হিসেবে সেভ করে।' } },
  { id: 'reuse', name: { en: 'Reuse', bn: 'ফের কাজে লাগায়' }, text: { en: 'A new task reuses saved steps.', bn: 'নতুন কাজ সেভ করা ধাপ ব্যবহার করে।' } },
  { id: 'prune', name: { en: 'Prune', bn: 'ছাঁটে' }, text: { en: 'Drops what nobody uses.', bn: 'যা কেউ ব্যবহার করে না তা ফেলে দেয়।' } },
  { id: 'execute', name: { en: 'Execute', bn: 'চালায়' }, text: { en: 'Replays the skill in any app.', bn: 'যেকোনো অ্যাপে স্কিলটি আবার চালায়।' } },
]

export const roadmap = [
  { phase: { en: 'Phase 1', bn: 'ধাপ ১' }, title: { en: 'Base knowledge', bn: 'ভিত্তি জ্ঞান' }, steps: [
    { n: 1, name: { en: 'Data collection', bn: 'তথ্য সংগ্রহ' } },
    { n: 2, name: { en: 'Annotation', bn: 'অ্যানোটেশন' } },
    { n: 3, name: { en: 'Model training', bn: 'মডেল ট্রেনিং' } },
  ] },
  { phase: { en: 'Phase 2', bn: 'ধাপ ২' }, title: { en: 'Memory', bn: 'মেমোরি' }, steps: [
    { n: 4, name: { en: 'Short and long-term memory', bn: 'শর্ট ও লং-টার্ম মেমোরি' } },
    { n: 5, name: { en: 'Growth-check gate', bn: 'গ্রোথ-চেক গেট' } },
  ] },
  { phase: { en: 'Phase 3', bn: 'ধাপ ৩' }, title: { en: 'Integration', bn: 'একীকরণ' }, steps: [
    { n: 6, name: { en: 'Big and Small Trees', bn: 'বড় ও ছোট গাছ' } },
    { n: 7, name: { en: 'Garbage collection', bn: 'গার্বেজ কালেকশন' } },
    { n: 8, name: { en: 'Agent integration', bn: 'এজেন্ট ইন্টিগ্রেশন' } },
  ] },
]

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
  { q: 'Which encoder?', a: 'Three small models in a row. YOLO11s finds the buttons, inputs and cards. TypeNet says what kind of element each is, and IconNet names the icon in it. Together they hold about 12 million parameters.' },
]

export const faq = [
  { question: { en: 'How is it different from fine-tuning?', bn: 'ফাইন-টিউনিং থেকে আলাদা কোথায়?' }, answer: { en: 'Fine-tuning overwrites shared weights. MEGAMIND adds each skill as its own tree, so old skills stay intact.', bn: 'ফাইন-টিউনিং শেয়ার করা ওয়েট বদলে দেয়। MEGAMIND প্রতিটি স্কিল আলাদা গাছ হিসেবে যোগ করে, তাই পুরোনো স্কিল অক্ষত থাকে।' } },
  { question: { en: 'Why Big and Small Trees?', bn: 'বড় ও ছোট গাছ কেন?' }, answer: { en: 'Tasks share steps like “Log in”. Storing each step once saves memory and turns pruning into a simple count.', bn: 'কাজগুলো “Log in”-এর মতো ধাপ ভাগ করে নেয়। প্রতিটি ধাপ একবার জমা রাখলে মেমোরি বাঁচে, আর ছাঁটাই হয়ে যায় সহজ গণনা।' } },
  { question: { en: 'What if a skill is rarely used?', bn: 'কোনো স্কিল কম ব্যবহার হলে?' }, answer: { en: 'Weak links fade. A skill nobody uses is deleted.', bn: 'দুর্বল সংযোগ ক্ষয় হয়। কেউ ব্যবহার না করলে স্কিল মুছে যায়।' } },
  { question: { en: 'Does it work today?', bn: 'এখন কি কাজ করে?' }, answer: { en: 'Yes. Five models are trained and measured. See Results.', bn: 'হ্যাঁ। পাঁচটি মডেল ট্রেন ও পরিমাপ করা হয়েছে। ফলাফল দেখুন।' } },
]

export const comparison = [
  { aspect: { en: 'Adding a skill', bn: 'নতুন স্কিল' }, fineTuning: { en: 'Retrain everything', bn: 'সব আবার ট্রেন' }, rpa: { en: 'Write a new script', bn: 'নতুন স্ক্রিপ্ট লেখা' }, vlm: { en: 'Prompt every time', bn: 'প্রতিবার প্রম্পট' }, megamind: { en: 'Grow one new tree', bn: 'একটি নতুন গাছ' } },
  { aspect: { en: 'Old skills', bn: 'পুরোনো স্কিল' }, fineTuning: { en: 'Can be overwritten', bn: 'মুছে যেতে পারে' }, rpa: { en: 'Break when the UI changes', bn: 'UI বদলালে ভাঙে' }, vlm: { en: 'No memory', bn: 'মেমোরি নেই' }, megamind: { en: 'Kept apart, safe', bn: 'আলাদা, নিরাপদ' } },
  { aspect: { en: 'A moved button', bn: 'বাটন সরলে' }, fineTuning: { en: 'Needs new data', bn: 'নতুন ডেটা লাগে' }, rpa: { en: 'Script breaks', bn: 'স্ক্রিপ্ট ভাঙে' }, vlm: { en: 'Reads the screen again', bn: 'আবার স্ক্রিন পড়ে' }, megamind: { en: 'Still finds it', bn: 'ঠিকই খুঁজে পায়' } },
  { aspect: { en: 'Memory', bn: 'মেমোরি' }, fineTuning: { en: 'Fixed weights', bn: 'ফিক্সড ওয়েট' }, rpa: { en: 'Grows with scripts', bn: 'স্ক্রিপ্টের সঙ্গে বাড়ে' }, vlm: { en: 'In the cloud', bn: 'ক্লাউডে' }, megamind: { en: 'Pruned, stays small', bn: 'ছাঁটা, ছোট থাকে' } },
]

export const useCases = [
  { id: 'posting', title: { en: 'Publishing across apps', bn: 'একাধিক অ্যাপে পোস্ট' }, problem: { en: 'Same post, many apps, every day.', bn: 'একই পোস্ট, অনেক অ্যাপ, প্রতিদিন।' }, approach: { en: 'Record once. Shared steps are stored once.', bn: 'একবার রেকর্ড করুন। শেয়ার করা ধাপ একবারই জমা থাকে।' } },
  { id: 'legacy', title: { en: 'Old desktop software', bn: 'পুরোনো ডেস্কটপ সফটওয়্যার' }, problem: { en: 'No API. No scripting.', bn: 'API নেই। স্ক্রিপ্টিংও নেই।' }, approach: { en: 'Works from pixels alone.', bn: 'শুধু পিক্সেল দেখেই কাজ করে।' } },
  { id: 'accessibility', title: { en: 'Assistive automation', bn: 'সহায়ক অটোমেশন' }, problem: { en: 'Long routines tire people with motor impairments.', bn: 'লম্বা রুটিন শারীরিক সীমাবদ্ধতায় ক্লান্তিকর।' }, approach: { en: 'Record once, run with one command.', bn: 'একবার রেকর্ড করুন, এক কমান্ডে চালান।' } },
  { id: 'qa', title: { en: 'Testing after a redesign', bn: 'রিডিজাইনের পর টেস্ট' }, problem: { en: 'Selector-based tests fail when the design moves.', bn: 'ডিজাইন বদলালে সিলেক্টর-ভিত্তিক টেস্ট ফেল করে।' }, approach: { en: 'Follows the element, not the coordinates.', bn: 'কোঅর্ডিনেট নয়, এলিমেন্ট অনুসরণ করে।' } },
]

export const stack = [
  { part: 'Annotation', tool: 'Roboflow', why: 'Bounding boxes exported in YOLO format' },
  { part: 'Prompt', tool: 'Custom Transformer', why: 'Marks the tasks and apps in a typed prompt' },
  { part: 'Detection', tool: 'YOLO11s', why: 'Finds buttons, inputs and cards' },
  { part: 'Naming', tool: 'Small CNNs', why: 'Give the element type and one of 81 icon names' },
  { part: 'Framework', tool: 'PyTorch', why: 'Training and inference' },
  { part: 'Memory graph', tool: 'NetworkX', why: 'Directed graphs for Big and Small Trees' },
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
  { id: 'forgetting', title: { en: 'Forgets', bn: 'ভুলে যায়' }, problem: { en: 'A new task overwrites old skills.', bn: 'নতুন কাজ শেখালে পুরোনো স্কিল মুছে যায়।' }, response: { en: 'Every skill is its own tree. Nothing is overwritten.', bn: 'প্রতিটি স্কিল আলাদা গাছ। কিছুই মুছে যায় না।' } },
  { id: 'rigidity', title: { en: 'Breaks', bn: 'ভেঙে পড়ে' }, problem: { en: 'A moved button breaks the script.', bn: 'বাটন সরলেই স্ক্রিপ্ট ভেঙে যায়।' }, response: { en: 'It looks for the button, not its position.', bn: 'জায়গা নয়, বাটনটাই খুঁজে নেয়।' } },
  { id: 'bloat', title: { en: 'Bloats', bn: 'ফুলে ওঠে' }, problem: { en: 'Memory only ever grows.', bn: 'মেমোরি শুধু বাড়তেই থাকে।' }, response: { en: 'Shared steps are stored once. Unused ones are pruned.', bn: 'শেয়ার করা ধাপ একবারই জমা হয়। অব্যবহৃত ধাপ ছাঁটা হয়।' } },
]
