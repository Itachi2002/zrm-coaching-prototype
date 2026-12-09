import { useState } from 'react'
import About from './components/About'
import BodyBeyond from './components/BodyBeyond'
import Faq from './components/Faq'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import IntakeForm from './components/IntakeForm'
import PersonalTraining from './components/PersonalTraining'
import Problem from './components/Problem'
import { pageUrl } from './content'
const services = [ ['body-and-beyond/', 'Body & Beyond', 'Online fitness and nutrition coaching with ongoing accountability.'], ['personal-training/', 'Personal training', 'One-to-one guidance to build gym confidence.'], ['about/', 'Meet Zoë', 'Learn about the ZRM coaching approach.'], ['enquire/', 'Introductory consultation', 'Explore the next step with a demonstration enquiry.'] ]
function ServiceLinks({page}) { return <section className="section-space bg-cream-deep"><div className="wrap"><h2 className="display text-4xl text-chocolate">{page === 'home' ? 'Find the right coaching for you' : 'Explore your next step'}</h2><div className="mt-8 grid gap-4 sm:grid-cols-2">{services.filter(([url]) => url !== `${page}/`).map(([url,title,desc]) => <a key={url} href={pageUrl(url)} className="rounded-2xl bg-paper p-6 text-chocolate ring-1 ring-chocolate/10 hover:underline"><h3 className="font-serif text-2xl">{title}</h3><p className="mt-2 text-sm text-muted">{desc}</p></a>)}</div></div></section> }
export default function App() {
  const page = document.documentElement.dataset.page || 'home'
  const query = new URLSearchParams(window.location.search).get('interest')
  const [interest,setInterest] = useState(['body-beyond','personal-training'].includes(query) ? query : '')
  return <><a href="#main" className="skip-link">Skip to content</a><Header page={page}/><main id="main" className={page === 'home' ? '' : 'pt-28 sm:pt-32'}>
  {page === 'home' && <><Hero/><Problem/></>}
  {page === 'body-and-beyond' && <><BodyBeyond/><HowItWorks/><Faq/></>}
  {page === 'personal-training' && <PersonalTraining/>}
  {page === 'about' && <About/>}
  {page === 'enquire' && <><IntakeForm interest={interest} onInterestChange={setInterest} directed={false} requestId={0}/><HowItWorks/></>}
  <ServiceLinks page={page}/></main><Footer/></>
}
