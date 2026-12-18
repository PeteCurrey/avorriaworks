import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { Opener } from '@/components/page/Parts';
import l from '../legal.module.css';

export const metadata: Metadata = {
  title: 'Terms',
  description: 'The terms covering use of the Avorria website. Client work is governed by its own signed agreement.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <Reveal>
      <Opener
        kicker="Terms"
        heading="The terms for this website."
        lead="These cover the site you are reading. They do not cover client work, which is governed by the agreement we sign with you, or by the platform terms if you run on Avorria Works."
      />
      <section className="av-section">
        <div className="av-shell">
          <div className={l.wrap}>
            <p className={l.updated}>Last updated 17 December 2026</p>
            <p className={l.pending}>
              Draft, pending review by Avorria&rsquo;s solicitor before the site goes to production.
              The company details below need filling in with the registered entity.
            </p>

            <h2>Who you are dealing with</h2>
            <p>
              Avorria, a company registered in England and Wales. Registered office and company
              number to be confirmed. Contact: hello@avorria.com.
            </p>

            <h2>What is on this site</h2>
            <p>
              Descriptions of what we build and what it costs. Prices shown are current at the date
              above and exclude VAT. They are an honest statement of what we charge, not a binding
              quotation: your written quotation is the binding one, and we will give you that before
              any work starts.
            </p>

            <h2>Capability described here</h2>
            <p>
              Where this site describes what Avorria Works does, it describes the product as we will
              demonstrate it to you. If something is planned rather than built, we will say so in the
              demo rather than let you find out later. Nothing on this site forms part of a contract
              unless it is repeated in one.
            </p>

            <h2>Our work, and other people&rsquo;s</h2>
            <p>
              The design, code, words and imagery on this site belong to Avorria. Client names and
              logos shown in our work belong to those clients and appear with their agreement.
              Please do not reproduce any of it without asking.
            </p>

            <h2>Links out</h2>
            <p>
              Where we link to someone else&rsquo;s site we are not responsible for what is on it.
              Any link that earns us a commission is marked as such.
            </p>

            <h2>Liability</h2>
            <p>
              We take care over what we publish here but we do not warrant that it is complete or
              error free, and we are not liable for decisions taken on the strength of this website
              alone. Nothing here limits liability for death or personal injury caused by negligence,
              for fraud, or for anything else that cannot lawfully be limited.
            </p>

            <h2>Governing law</h2>
            <p>
              These terms are governed by the law of England and Wales, and the courts of England and
              Wales have exclusive jurisdiction.
            </p>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
