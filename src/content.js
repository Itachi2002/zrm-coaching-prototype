export const pageUrl = (path = '') => `${import.meta.env.BASE_URL}${path}`
export const navLinks = [
  { href: pageUrl(), id: 'home', label: 'Home' },
  { href: pageUrl('body-and-beyond/'), id: 'body-and-beyond', label: 'Body & Beyond' },
  { href: pageUrl('personal-training/'), id: 'personal-training', label: 'Personal Training' },
  { href: pageUrl('about/'), id: 'about', label: 'About Zoe' },
]
export const paths = [
  {value:'body-beyond',label:'Body & Beyond',detail:'Online coaching · 3–6 months',url:'body-and-beyond/'},
  {value:'personal-training',label:'Personal training',detail:'One-to-one sessions in the gym',url:'personal-training/'},
  {value:'combined',label:'The combination',detail:'Online coaching and in-person training',url:'enquire/?interest=combined'},
]
export const goals = [
  {value:'strength',label:'Build muscle and get stronger',detail:'Stronger lifts, a firmer and fuller shape.'},
  {value:'fat-loss',label:'Lose fat sustainably',detail:'Less fat, more definition, no crash diets.'},
  {value:'confidence',label:'Master technique and feel confident in the gym',detail:'Move with confidence and lift with better technique.'},
  {value:'consistency',label:'Create structure and consistency',detail:'A routine that fits your life and that you can keep.'},
  {value:'progress',label:'Get more out of my current training',detail:'Track your progress and work towards heavier lifts.'},
]
export const programmeFeatures = [
  {title:'Training in Everfit',text:'I build your plan in Everfit with exercise demonstrations, RPE guidance and feedback on videos of your technique.'},
  {title:'Nutrition in MyFitnessPal',text:'I help you set calorie and macro goals that support your training and fit your real life.'},
  {title:'Sunday check-in and one-to-one call',text:'I personally review every check-in and talk through your progress and next steps with you.'},
  {title:'WhatsApp support between check-ins',text:'I answer your messages myself, so you can ask questions as they come up.'},
  {title:'Training and nutrition guides',text:'Practical resources to help you understand what you are doing, and why.'},
  {title:'Progress you can see and feel',text:'We look at strength, measurements, progress photos if you choose, and how your clothes fit — not just the scale.'},
]
export const faqs = [
  ['How long does Body & Beyond take?','Three to six months, depending on your goal and starting point. We decide together during the intro call.'],
  ['How much does coaching cost?','I discuss the price with you after our free intro call, based on the support that fits you.'],
  ['Can I still eat out or go to parties?','Yes. We make a realistic nutrition plan that makes room for your social life rather than expecting perfection.'],
  ['What if I miss a workout?','Tell me what happened. We can adjust the plan and keep going instead of starting over.'],
  ['Are the apps free?','I will confirm which app access or subscriptions you need before you start.'],
  ['Can I combine online coaching with PT?','Yes. You can choose Body & Beyond, in-person personal training, or combine both.'],
  ['Do I need gym experience?','No. I adjust the plan to your starting point, whether you are new to the gym or already training.'],
]
export const ptFaqs = [
  ['Do I need experience?','No. I meet you where you are and teach technique step by step.'],
  ['Can I combine PT with online coaching?','Yes. Body & Beyond can give you support between our sessions.'],
  ['Where and when do we train?','I will confirm the location, availability, session length and frequency with you during our intro call.'],
  ['Can I book individual sessions or a package?','We can discuss individual sessions and package options during our intro call.'],
]
export const socials = [
  {name:'Instagram',handle:'@zoerobinmay',href:'https://www.instagram.com/zoerobinmay/'},
  {name:'TikTok',handle:'@zoerobinmay',href:'https://www.tiktok.com/@zoerobinmay'},
]
