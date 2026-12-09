export const pageUrl = (path = '') => `${import.meta.env.BASE_URL}${path}`
export const navLinks = [
  { href: pageUrl(), id: 'home', label: 'Home' },
  { href: pageUrl('body-and-beyond/'), id: 'body-and-beyond', label: 'Body & Beyond' },
  { href: pageUrl('personal-training/'), id: 'personal-training', label: 'Personal Training' },
  { href: pageUrl('about/'), id: 'about', label: 'About Zoë' },
]
export const supports = [
  { value: 'consistency', label: 'Staying consistent' },
  { value: 'gym-confidence', label: 'Feeling confident in the gym' },
  { value: 'nutrition', label: 'Nutrition that fits my life' },
  { value: 'unsure', label: 'I am not sure yet' },
]

export const paths = [
  {
    value: 'body-beyond',
    label: 'Body & Beyond',
    detail: 'Online coaching, three to six months',
  },
  {
    value: 'personal-training',
    label: 'Personal training',
    detail: 'In-person, one-to-one sessions',
  },
  {
    value: 'not-sure',
    label: 'I am not sure yet',
    detail: 'Talk it through on an intro call',
  },
]

export const pillars = [
  {
    number: '01',
    title: 'Structure',
    text: 'A plan shaped around your life, your goal, and the week you actually have.',
  },
  {
    number: '02',
    title: 'Accountability',
    text: 'A coach who is in the week with you, rather than a login you are left to open alone.',
  },
  {
    number: '03',
    title: 'Guidance and mindset',
    text: 'Support for showing up again, including after the days that do not go to plan.',
  },
]

export const programmeFeatures = [
  {
    title: 'Personalised training in Everfit',
    text: 'Your sessions live in Everfit, written for you and adjusted as you progress.',
  },
  {
    title: 'Nutrition guidance',
    text: 'Direction that fits your life and your goal, talked through with you rather than copied from one plan for everyone.',
  },
  {
    title: 'Progress tracking',
    text: 'A clear look at what is changing, so the next step is based on your progress.',
  },
  {
    title: 'Weekly Google Meet check-ins',
    text: 'A set conversation each week to review the plan, adjust it, and keep it honest.',
  },
  {
    title: 'Daily WhatsApp communication',
    text: 'Contact through the week, so a question or a wobble does not have to wait until the next call.',
  },
]

export const trainingPoints = [
  'One coach, one client, in the session together.',
  'Technique and gym confidence taught side by side.',
  'A way of training you can repeat when you are in the gym on your own.',
]

export const biographyPlaceholders = [
  'Qualifications and coaching credentials.',
  'Where Zoe is based, and where in-person sessions happen.',
  'Zoe’s own account of how she came to this work, in her words.',
]

export const philosophy = [
  'The plan is written for one person.',
  'Accountability is part of the coaching, every week.',
  'Mindset sits alongside training and nutrition, because consistency asks for more than information.',
  'Progress should be sustainable enough to keep after the programme ends.',
]

export const steps = [
  {
    number: '01',
    title: 'Discover',
    text: 'Read how ZRM Coaching supports consistency, and which path fits: Body & Beyond online, or personal training in person.',
  },
  {
    number: '02',
    title: 'Apply',
    text: 'Send a short note through the journey form. On this prototype the form is a demo, and your answers stay on this page.',
  },
  {
    number: '03',
    title: 'Intro call',
    text: 'A conversation to see whether the support fits your goal, your schedule, and the way you like to be coached. Pricing is shared here, on enquiry.',
  },
  {
    number: '04',
    title: 'Get started',
    text: 'If you decide to work together, your plan, your check-ins, and your way of staying in touch begin.',
  },
]

export const faqs = [
  { id: 'busy', question: 'Can online coaching fit around a busy schedule?', answer: ['Body & Beyond uses personalised plans and weekly check-ins to review what is realistic alongside work, study and other commitments. Changes can be discussed during coaching.'] },
  { id: 'setbacks', question: 'What if I struggle to stay consistent?', answer: ['Weekly reflection and ongoing communication are designed to help you discuss setbacks and adjust your routine, rather than start from zero.'] },
  {
    id: 'duration',
    question: 'How long is the programme?',
    answer: [
      'Body & Beyond runs for three to six months. The length within that range depends on your goal and where you are starting, and it is confirmed on the intro call.',
      'Personal training is arranged as individual sessions or in a block you agree together. This page does not set a fixed package.',
    ],
  },
  {
    id: 'online',
    question: 'Is the coaching delivered online?',
    answer: [
      'Body & Beyond is online. Training is programmed in Everfit, you meet weekly on Google Meet, and you stay in touch through the week on WhatsApp.',
      'Personal training is in person. You can join the online programme without living near a particular studio.',
    ],
  },
  {
    id: 'beginners',
    question: 'Is this suitable if I am a beginner, or if I keep starting over?',
    answer: [
      'Yes. Both paths are for women who are new to the gym, coming back after a break, or already training and finding it hard to stay consistent.',
      'You are welcome to arrive without a current plan, and without feeling confident in a gym.',
    ],
  },
  {
    id: 'accountability',
    question: 'What does accountability look like?',
    answer: [
      'Accountability is part of the coaching. On Body & Beyond it is a weekly Google Meet and daily WhatsApp, so there is a person in the week with you. A quiet week is something you can bring to the conversation.',
      'In personal training, accountability is the session itself: a time you show up, and a coach who is there with you.',
    ],
  },
  {
    id: 'pricing',
    question: 'How much does it cost?',
    answer: [
      'Pricing is shared on enquiry, after an intro call. This prototype does not list fees, and nothing on this page should be read as a price.',
    ],
  },
]

export const socials = [
  {
    name: 'Instagram',
    handle: '@zoerobinmay',
    href: 'https://www.instagram.com/zoerobinmay/',
  },
  {
    name: 'TikTok',
    handle: '@zoerobinmay',
    href: 'https://www.tiktok.com/@zoerobinmay',
  },
]
