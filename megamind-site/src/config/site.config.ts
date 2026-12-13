export interface Release {
  version: string
  date: string
  macos?: { url: string; size: string; checksum: string }
  windows?: { url: string; size: string; checksum: string }
  linux?: { url: string; size: string; checksum: string }
  releaseNotesUrl?: string
}

export const siteConfig = {
  name: 'MEGAMIND',
  tagline: 'A research project on a bio-inspired, memory-augmented agent that learns UI tasks from screen recordings.',
  repoUrl: 'https://github.com/shuvosinghpartho/megaMind',
  contactEmail: '', // add a real address to show the contact form
  domain: 'https://megamind.ai',
  license: '', // the README says the license is still to be decided
  deepLinkScheme: 'megamind://',
  waitlistEndpoint: '',
  releases: [] as Release[], // no releases exist yet
}
