export const pageUrl = (path = '') => `${import.meta.env.BASE_URL}${path}`
export const navLinks = [
  { href: pageUrl(), id: 'home', label: 'Home' },
  { href: pageUrl('body-and-beyond/'), id: 'body-and-beyond', label: 'Body & Beyond' },
  { href: pageUrl('personal-training/'), id: 'personal-training', label: 'Personal Training' },
  { href: pageUrl('about/'), id: 'about', label: 'Over mij' },
]
export const paths = [
  {value:'body-beyond',label:'Body & Beyond',detail:'Online coaching · 3–6 maanden',url:'body-and-beyond/'},
  {value:'personal-training',label:'Personal training',detail:'1-op-1 begeleiding in de gym',url:'personal-training/'},
  {value:'combined',label:'De combinatie',detail:'Online coaching en samen trainen',url:'enquire/?interest=combined'},
]
export const goals = [
  {value:'strength',label:'Spieren opbouwen en sterker worden',detail:'Zwaarder tillen en een sterker, voller lichaam.'},
  {value:'fat-loss',label:'Op een duurzame manier vet verliezen',detail:'Minder vet, meer definitie, zonder crashdiëten.'},
  {value:'confidence',label:'Techniek beheersen en me zeker voelen in de gym',detail:'Met vertrouwen bewegen en beter leren tillen.'},
  {value:'consistency',label:'Structuur en consistentie creëren',detail:'Een routine die bij je leven past en die je volhoudt.'},
  {value:'progress',label:'Ik train al, maar wil er meer uithalen',detail:'Je progressie volgen en steeds sterker worden.'},
]
export const programmeFeatures = [
  {title:'Trainen met Everfit',text:'Ik maak je schema in Everfit, met demovideo’s, RPE-richtlijnen en feedback op filmpjes van je techniek.'},
  {title:'Voeding met MyFitnessPal',text:'Ik help je met calorie- en macrodoelen die bij je training en dagelijkse leven passen.'},
  {title:'Zondagse check-in en 1-op-1 gesprek',text:'Ik bekijk elke check-in zelf en bespreek je vooruitgang en volgende stappen met je.'},
  {title:'WhatsApp-begeleiding tussendoor',text:'Ik beantwoord je berichten zelf, zodat je tussendoor vragen kunt stellen.'},
  {title:'Handleidingen voor training en voeding',text:'Praktische uitleg zodat je weet wat je doet en waarom.'},
  {title:'Vooruitgang die je ziet en voelt',text:'We kijken naar kracht, metingen, optionele voortgangsfoto’s en hoe je kleding zit — niet alleen naar de weegschaal.'},
]
export const faqs = [
  ['Hoe lang duurt Body & Beyond?','Drie tot zes maanden, afhankelijk van je doel en startpunt. Dat bepalen we samen tijdens de kennismaking.'],
  ['Wat kost coaching?','Na de gratis kennismaking bespreek ik de prijs op basis van de begeleiding die bij je past.'],
  ['Kan ik nog uit eten of naar feestjes?','Ja. We maken een realistisch voedingsplan waarin ruimte is voor je sociale leven.'],
  ['Wat als ik een training mis?','Vertel me wat er speelde. We passen het plan aan en gaan verder, zonder opnieuw te beginnen.'],
  ['Zijn de apps gratis?','Voor de start vertel ik je welke toegang of abonnementen je nodig hebt.'],
  ['Kan ik online coaching combineren met PT?','Ja. Je kunt kiezen voor Body & Beyond, personal training in de gym of een combinatie.'],
  ['Heb ik ervaring in de gym nodig?','Nee. Ik pas het plan aan jouw niveau aan, of je nu net begint of al langer traint.'],
]
export const ptFaqs = [
  ['Heb ik ervaring nodig?','Nee. Ik sluit aan bij jouw niveau en leer je stap voor stap de juiste techniek.'],
  ['Kan ik PT combineren met online coaching?','Ja. Met Body & Beyond krijg je ook begeleiding tussen onze sessies door.'],
  ['Waar en wanneer trainen we?','Tijdens onze kennismaking bespreken we de locatie, beschikbaarheid, sessieduur en frequentie.'],
  ['Kan ik losse sessies of een pakket boeken?','Tijdens de kennismaking bespreken we de mogelijkheden voor losse sessies en pakketten.'],
]
export const socials = [
  {name:'Instagram',handle:'@zoerobinmay',href:'https://www.instagram.com/zoerobinmay/'},
  {name:'TikTok',handle:'@zoerobinmay',href:'https://www.tiktok.com/@zoerobinmay'},
]
