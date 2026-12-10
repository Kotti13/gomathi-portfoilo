/**
 * Default UI text (menus, buttons, footer, contact form). Seeded into the
 * "UI Labels" global in Payload; also the fallback when a field is left empty.
 */
export const UI_DEFAULTS = {
  nav: {
    _label: 'Navigation menu',
    about: 'ABOUT',
    experience: 'EXPERIENCE',
    activities: 'ACTIVITIES',
    lessonPlans: 'LESSON PLANS',
    qualifications: 'QUALIFICATIONS',
    contact: 'CONTACT',
  },
  footer: {
    _label: 'Footer',
    navigate: 'NAVIGATE',
    connect: 'CONNECT',
    linkedin: 'LinkedIn',
    email: 'Email',
    downloads: 'Downloads',
    rightsReserved: 'All Rights Reserved.',
    linkAbout: 'About',
    linkExperience: 'Experience',
    linkActivities: 'Activities',
    linkLessonPlans: 'Lesson Plans',
    linkQualifications: 'Qualifications',
    linkContact: 'Contact',
  },
  buttons: {
    _label: 'Buttons & links',
    downloadCv: 'Download CV',
    explorePortfolio: 'Explore Portfolio',
    browseActivities: 'Browse Activities',
    getInTouch: 'Get in Touch',
    sendEmail: 'Send Email',
    contactForm: 'Contact Form',
    fullTimeline: 'Full timeline',
    currentRole: 'Current',
    viewAll: 'View all',
    allActivities: 'All activities',
    allLessonPlans: 'All lesson plans',
    viewPlan: 'View plan',
    allVideos: 'All videos',
    clearFilters: 'Clear filters',
    prev: 'Prev',
    next: 'Next',
    home: 'Home',
  },
  contact: {
    _label: 'Contact section & form',
    sectionTitle: "Let's work together",
    sectionText:
      "Whether you're looking for an experienced educator, a collaborator for your school or programme, or exploring international partnership opportunities — I'd love to hear from you.",
    formName: 'Name',
    formEmail: 'Email',
    formSubject: 'Subject',
    formMessage: 'Message',
    placeholderName: 'Your full name',
    placeholderEmail: 'your@email.com',
    placeholderSubject: 'E.g. Teaching opportunity, collaboration...',
    placeholderMessage: 'Tell me about your opportunity or enquiry...',
    sending: 'Sending...',
    send: 'Send Message',
    privacyNote: 'Your message is kept private and will only be seen by Gomathi.',
    successTitle: 'Message sent!',
    successText: "Thank you for getting in touch. I'll respond as soon as possible.",
  },
} as const

type Defaults = typeof UI_DEFAULTS
export type UILabels = { [G in keyof Defaults]: { [K in Exclude<keyof Defaults[G], '_label'>]: string } }

/** Merge Payload data over the defaults so every label always has a value. */
export function resolveUI(data: any): UILabels {
  const out: any = {}
  for (const [group, fields] of Object.entries(UI_DEFAULTS)) {
    out[group] = {}
    for (const [key, def] of Object.entries(fields)) {
      if (key === '_label') continue
      out[group][key] = data?.[group]?.[key] || def
    }
  }
  return out
}
