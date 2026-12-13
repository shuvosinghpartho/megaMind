<div align="center">

<img src="assets/banner.svg" alt="MEGAMIND: Bio-Inspired Continual Learning UI Agent" width="100%">

<br/>

**A bio-inspired, memory-augmented agent designed to learn UI tasks from screen recordings and keep what it has learned.**

<br/>

![Status](https://img.shields.io/badge/status-Phase_1_·_Model_Training-58a6ff?style=for-the-badge)
![Architecture](https://img.shields.io/badge/memory-Tree--Graph_Hybrid-3fb950?style=for-the-badge)
![Learning](https://img.shields.io/badge/learning-Imitation_·_Continual-f0883e?style=for-the-badge)
![Vision](https://img.shields.io/badge/vision-YOLO_nano-bc8cff?style=for-the-badge)
![License](https://img.shields.io/badge/license-TBD-lightgrey?style=for-the-badge)

[Status](#-where-things-stand) ·
[Why](#-why-megamind) ·
[Architecture](#%EF%B8%8F-system-architecture) ·
[Memory](#-memory-model) ·
[Gate](#-growth-check-gate) ·
[Forgetting](#-forgetting-and-pruning) ·
[Perception](#%EF%B8%8F-phase-1-perception) ·
[Website](#-project-website) ·
[Roadmap](#-roadmap)

</div>

<img src="assets/divider.svg" alt="" width="100%">

> **Thesis:** *A Bio-Inspired Memory-Augmented Continual Learning System with Dynamic Category Growth.*

**MEGAMIND** is a UI automation agent that learns new tasks by watching screen recordings (**imitation learning**) and is designed to build up skills over time **without forgetting earlier ones**.

Instead of retraining one large network for every new task, it takes its cue from how people learn: start with a small base of knowledge, **grow a structured skill memory** from repeated behaviour, and prune what stops being useful, so the agent stays small enough for edge devices.

| 👁️ Perception | 🧠 Memory | 🚪 Growth Gate | 🧹 Forgetting |
|:---:|:---:|:---:|:---:|
| Finds *what can be clicked* | Remembers *what to do* | Decides *what is worth remembering* | Drops *what is no longer needed* |

## 📍 Where things stand

| Part | State |
|------|-------|
| Icon dataset (100 classes) | ✅ Built |
| Perception: lightweight UI detector | ⏳ In progress |
| [Project website](#-project-website) | ✅ Runs locally |
| Short-term memory, growth gate, long-term memory | 📐 Designed, not yet implemented |
| Garbage collection, end-to-end agent | 📐 Designed, not yet implemented |

<img src="assets/divider.svg" alt="" width="100%">

## 🎯 Why MEGAMIND

<img src="assets/forgetting-concept.svg" alt="Conceptual comparison of catastrophic forgetting and memory growth" width="100%">

| Problem | How MEGAMIND is designed to respond |
|---------|-------------------------------------|
| **Catastrophic forgetting.** Training on new tasks overwrites old skills. | New skills are added to memory as new trees. Existing trees are left alone. |
| **Brittle automation.** Agents break when a button moves or a layout changes. | A task-relevant encoder looks for buttons and icons instead of memorizing pixels. |
| **Memory bloat.** Storing every low-level detail is too heavy for edge devices. | Shared Small Trees avoid duplication, and garbage collection prunes what is unused. |

> [!NOTE]
> The chart above is a **conceptual illustration of the design goal**, not an experimental result.

<img src="assets/divider.svg" alt="" width="100%">

## 🏗️ System Architecture

<img src="assets/architecture.svg" alt="MEGAMIND system architecture: encoder, short-term memory, growth-check gate, long-term memory and garbage collection" width="100%">

| Component | Role |
|-----------|------|
| **Parent Tree (Root)** | Base knowledge. Starts minimal and grows. |
| **Image Encoder** | The agent's "visual cortex". Finds buttons and icons. |
| **Short-Term Memory (STM)** | Temporary buffer for unconfirmed actions. |
| **Growth-Check Gate** | Promotes only cohesive, repeated action clusters. |
| **Long-Term Memory (LTM)** | Reusable skills stored as Big Trees and Small Trees joined by graph edges. |
| **Garbage Collector** | Reference counting and time decay remove orphaned skills and weak edges. |

### From recording to skill

<img src="assets/pipeline.svg" alt="Eight-step pipeline: observe, perceive, buffer, verify, consolidate, reuse, prune, execute" width="100%">

<img src="assets/divider.svg" alt="" width="100%">

## 🌳 Memory Model

Skills are stored in a **Hierarchical Skill Ontology**: **trees** express hierarchy (a compound task is built from smaller skills) and **graphs** express sequence and sharing.

<img src="assets/memory-graph.svg" alt="Tree-graph hybrid memory with Big Trees, Small Trees, reference counts and a pruned orphan" width="100%">

| Structure | Role | Example |
|-----------|------|---------|
| **Big Tree** | Compound task in one context (web or app) | FB Post (Web), Insta Post (App) |
| **Small Tree** | Atomic, reusable skill | Login, Click, Type Text |
| **Graph edge** | Sequence and dependency | Login → Click → Type Text |
| **Reference count** | Number of Big Trees using a Small Tree | `Login = 2`, `Click = 1` |

> [!TIP]
> Small Trees are **shared**. "Login" is stored once and referenced by every task that needs it.

<details>
<summary><b>Proposed data model (design sketch, not yet implemented)</b></summary>

<br/>

```python
from dataclasses import dataclass, field
from typing import Literal

@dataclass
class Action:
    kind: Literal["click", "type", "scroll"]
    target: str            # detected UI element (class + embedding or region id)
    payload: str | None = None

@dataclass
class SmallTree:           # atomic, reusable skill
    id: str
    name: str              # e.g. "login"
    steps: list[Action]
    ref_count: int = 0     # number of Big Trees referencing this skill
    last_used: float = 0.0

@dataclass
class BigTree:             # compound task
    id: str
    name: str              # e.g. "fb_post"
    context: Literal["web", "app"]
    sequence: list[str] = field(default_factory=list)  # ordered Small Tree ids
```

</details>

<img src="assets/divider.svg" alt="" width="100%">

## 🚪 Growth-Check Gate

<img src="assets/growth-gate.svg" alt="Growth-check gate promoting cohesive repeated actions to long-term memory and discarding noise" width="100%">

The gate is the main defence against learning noise. An observation reaches long-term memory only if it passes every check.

| Check | Question | Proposed parameter |
|-------|----------|--------------------|
| **Repetition** | Has this cluster been seen enough times? | `min_repetitions` |
| **Cohesion** | Do the sightings share order, context and targets? | `cohesion_threshold` |
| **Relevance** | Do the actions touch task-relevant elements? | `min_relevant_ratio` |
| **Persistence** | Is it stable over time, not a one-off burst? | `time_window` |

What fails waits in short-term memory for more evidence, or expires.

<img src="assets/divider.svg" alt="" width="100%">

## 🧹 Forgetting and Pruning

<img src="assets/forgetting.svg" alt="An unused task's edges decay, reference counts drop, the orphaned Click skill is deleted and shared skills remain" width="100%">

| Mechanism | What it does | Effect |
|-----------|--------------|--------|
| **Time-based decay** | Weakens unused graph edges and cuts them below a threshold | Keeps the graph sparse |
| **Reference counting** | Deletes a Small Tree once no Big Tree references it | Removes orphaned skills |

<img src="assets/divider.svg" alt="" width="100%">

## 👁️ Phase 1: Perception

<img src="assets/perception.svg" alt="Illustration of a scan line marking icons and buttons in an app window" width="100%">

### Dataset

A semantic icon set rendered from open icon libraries (Iconify collections, Material Design, Font Awesome and Lucide). It lives in [`dataset/`](dataset/).

| Property | Value |
|----------|-------|
| Classes | 100 (`home`, `search`, `settings`, `wifi`, …) |
| Source icons | 1,930 |
| Split | 1,556 train · 187 validation · 187 test |
| Training images | 3,112 (each training icon plus one variant) |
| Format | YOLO, 512×512 on white |

### Results

<img src="assets/detector-results.svg" alt="mAP@0.5 91.4%, mAP@0.5:0.95 90.9%, precision 88.4%, recall 82.4%, weights 5.9 MB" width="100%">

> [!WARNING]
> These are early figures for **clean, single icons on a white background**. They say nothing yet about finding icons and buttons in real screenshots. The training log is not part of this repository.

### Train and run the detector

```bash
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install ultralytics

# from the repository root
yolo detect train data=dataset/data.yaml model=yolov10n.pt epochs=100 imgsz=640
yolo detect val   data=dataset/data.yaml model=runs/detect/train/weights/best.pt split=test
yolo export       model=runs/detect/train/weights/best.pt format=onnx
```

<details>
<summary><b>Use the trained model from Python</b></summary>

<br/>

```python
from ultralytics import YOLO

model = YOLO("runs/detect/train/weights/best.pt")

for r in model("icon.png"):
    for box, cls in zip(r.boxes.xyxy, r.boxes.cls):
        print(model.names[int(cls)], box.tolist())
```

</details>

<img src="assets/divider.svg" alt="" width="100%">

## 🌐 Project Website

An interactive site that explains the design, with labs for the skill trees, the growth gate and decay. Built with Vue 3, TypeScript and Vite.

```bash
cd megamind-site
npm install
./start.sh        # background server at http://localhost:5173
./stop.sh         # stop it
```

| Command | Does |
|---------|------|
| `./start.sh -f` | Run in the foreground |
| `npm run dev` | Vite dev server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build |

Pages: `/` (overview) and `/architecture` (interactive deep dive). Requires Node.js 20.19+ or 22.12+.

<img src="assets/divider.svg" alt="" width="100%">

## 🚀 Roadmap

<img src="assets/roadmap.svg" alt="Roadmap: two steps done, step three in progress, five steps planned" width="100%">

**Phase 1 · Base knowledge**
- [x] **1. Data collection** of UI elements, focused on icons, buttons and clickable items
- [x] **2. Preprocessing and annotation** in YOLO format
- [ ] **3. Model training** ⏳ *we are here*

**Phase 2 · Memory architecture**
- [ ] **4. STM and LTM** branches under the Parent Tree
- [ ] **5. Growth-Check Gate**

**Phase 3 · Integration and optimization**
- [ ] **6. Big Tree / Small Tree logic** with directed graphs
- [ ] **7. Garbage collection** with reference counting and decay
- [ ] **8. Final agent:** watch a recording, extract actions, execute them

## 📊 Evaluation Plan

| Area | Metric | Phase |
|------|--------|:-----:|
| **Perception** | mAP, precision and recall on unseen layouts and apps | 1 |
| **Forgetting** | Success on old skills after learning new ones | 2–3 |
| **Reuse** | Improvement on new tasks that share sub-skills | 3 |
| **Gate quality** | Share of noisy actions wrongly promoted | 2 |
| **Efficiency** | Memory size over time, with and without pruning | 3 |
| **End to end** | Task success across apps and after layout changes | 3 |

<img src="assets/divider.svg" alt="" width="100%">

## 🗂️ Repository Layout

```text
megaMind/
├── assets/           # Animated SVG diagrams used in this README
├── dataset/          # Icon dataset in YOLO format
├── megamind-site/    # Project website (Vue + Vite)
└── README.md
```

The memory modules (`stm`, `ltm`, `growth_gate`, `gc`) and the agent will be added in Phases 2 and 3.

**Tech stack:** Python · PyTorch · Ultralytics YOLO · Roboflow · NetworkX *(prototype)*

## 🔬 Open Research Questions

<details>
<summary><b>Design decisions still to be settled</b></summary>

<br/>

1. **Growth criteria.** How are "cohesive" and "repeated" defined?
2. **Action representation.** How are clicks, typing and scrolling extracted from video and stored?
3. **Element identity.** A detector says *where* an element is; reuse also needs *what it is*.
4. **Layout robustness.** How do skills survive a moved, recoloured or renamed button?
5. **Decay schedule.** How fast should edges fade, and how is rare but useful knowledge protected?
6. **Real-world data.** How is the gap between clean icon renders and real screenshots closed?
7. **Encoder choice.** YOLO nano alone, or with a separate attention module?

</details>

## ❓ FAQ

<details>
<summary><b>How is this different from fine-tuning a model on each new task?</b></summary>

<br/>

Fine-tuning changes shared weights, which can overwrite earlier skills. MEGAMIND keeps perception fixed and stores new skills as separate trees in memory, so adding one does not alter the others.

</details>

<details>
<summary><b>Why separate Big Trees and Small Trees?</b></summary>

<br/>

Compound tasks are often built from the same atomic skills. Storing those once and referencing them avoids duplication and makes reuse and pruning a matter of counting references.

</details>

<details>
<summary><b>Can I run it today?</b></summary>

<br/>

You can train and run the Phase 1 detector and run the website. The memory system is not implemented yet.

</details>

## 🤝 Contributing

1. Open an issue to discuss a change before starting work.
2. Fork and create a branch such as `feat/growth-gate` or `fix/annotation-labels`.
3. Keep commits focused, with clear messages (`feat: add reference counting`).
4. Open a pull request that links the issue.

The diagrams in `assets/` are self-contained animated SVGs. Edit them in any text editor and preview in a browser.

## 📄 License and Citation

**License:** _to be decided_. Icons in the dataset remain under the licenses of their source libraries.

```bibtex
@misc{megamind,
  title  = {MEGAMIND: A Bio-Inspired Memory-Augmented Continual Learning System with Dynamic Category Growth},
  note   = {Thesis project, work in progress},
  year   = {2026}
}
```

**Acknowledgements:** [Ultralytics](https://github.com/ultralytics/ultralytics), [Roboflow](https://roboflow.com), [Iconify](https://iconify.design), [Material Design Icons](https://fonts.google.com/icons), [Font Awesome](https://fontawesome.com) and [Lucide](https://lucide.dev).

<img src="assets/divider.svg" alt="" width="100%">

<div align="center">
<sub>MEGAMIND explores how staged memory, consolidation and selective forgetting can help UI agents keep learning.</sub>
</div>
