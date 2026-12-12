<script setup lang="ts">
const features = [
  { title: 'Survives redesigns', text: 'Detects element types instead of memorising pixel positions, so a moved button does not break the workflow' },
  { title: 'Tree-graph skill memory', text: 'Small Trees hold single actions and Big Trees compose them. Improve “Log in” once and every task benefits' },
  { title: 'Growth-check gate', text: 'Repetition, cohesion, relevance and persistence must all pass before anything is remembered' },
  { title: 'Selective forgetting', text: 'Reference counting and time decay remove orphaned skills, so memory stays bounded' },
  { title: 'Edge-ready runtime', text: 'ONNX inference and under 15 MB of skill memory, with no GPU cluster' },
  { title: 'Private by design', text: 'Recordings and skills stay on your machine, with no cloud round-trips' },
  { title: 'No scripting', text: 'Works on apps that have no API or accessibility hooks' },
  { title: 'Cross-platform', text: 'Native builds for macOS, Windows and Linux, plus a command line daemon' },
]
</script>

<template>
  <section id="features" class="section section--alt">
    <div class="wrap split">
      <div v-reveal class="sec-head">
        <h2>Automation you don’t have to maintain</h2>
      </div>
      <ul>
        <li v-for="(f, i) in features" :key="f.title" v-reveal="(i % 2) * 140" class="lantern">
          <h3>{{ f.title }}</h3>
          <p>{{ f.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 32px; }
li { padding: 24px 12px; border-top: 1px solid var(--color-rule-2); }
li::before { content: ''; position: absolute; top: -1px; left: 0; width: 100%; height: 2px; background: var(--color-accent); transform: scaleX(0); transform-origin: left; transition: transform 500ms var(--ease-out); }
li:hover::before { transform: scaleX(1); }
h3 { margin-bottom: 8px; }
p { color: var(--color-muted); font-size: var(--text-sm); }
@media (max-width: 620px) { ul { grid-template-columns: minmax(0, 1fr); } }
</style>
