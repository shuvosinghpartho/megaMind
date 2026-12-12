<script setup lang="ts">
import HeroSection from '@/components/site/HeroSection.vue'
import ProblemSection from '@/components/site/ProblemSection.vue'
import HowItWorks from '@/components/site/HowItWorks.vue'
import FeatureGrid from '@/components/site/FeatureGrid.vue'
import ResultsSection from '@/components/site/ResultsSection.vue'
import UseCasesSection from '@/components/site/UseCasesSection.vue'
import PricingSection from '@/components/site/PricingSection.vue'
import FaqSection from '@/components/site/FaqSection.vue'
import ContactSection from '@/components/site/ContactSection.vue'
import SiteFooter from '@/components/site/SiteFooter.vue'
</script>

<template>
  <div class="home">
    <HeroSection />
    <ProblemSection />
    <HowItWorks />
    <FeatureGrid />
    <ResultsSection />
    <UseCasesSection />
    <PricingSection />
    <FaqSection />
    <ContactSection />
    <SiteFooter />
  </div>
</template>
