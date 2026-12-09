import { faqs } from '../content'
export default function Faq() {
  return <section id="faq" className="section-space"><div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
    <div><p className="eyebrow">Questions</p><h2 className="display mt-4 text-4xl text-chocolate">Online coaching FAQs</h2></div>
    <div className="border-t border-chocolate/15">{faqs.map(item => <details key={item.id} className="border-b border-chocolate/15 py-5"><summary className="cursor-pointer font-serif text-xl text-chocolate">{item.question}</summary>{item.answer.map(answer => <p key={answer} className="mt-3 text-sm text-muted">{answer}</p>)}</details>)}</div>
  </div></section>
}
