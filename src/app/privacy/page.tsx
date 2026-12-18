import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { Opener } from '@/components/page/Parts';
import l from '../legal.module.css';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What Avorria collects through this website, why, how long it is kept and how to have it removed.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <Reveal>
      <Opener
        kicker="Privacy"
        heading="What we collect, and what we do with it."
        lead="Short, because there is not much of it. This covers this website. If you are a client running on Avorria Works, your data processing agreement governs that, not this page."
      />
      <section className="av-section">
        <div className="av-shell">
          <div className={l.wrap}>
            <p className={l.updated}>Last updated 17 December 2026</p>
            <p className={l.pending}>
              Draft, pending review by Avorria&rsquo;s solicitor before the site goes to production.
              The company details below need filling in with the registered entity.
            </p>

            <h2>Who we are</h2>
            <p>
              Avorria, a company registered in England and Wales. Registered office and company
              number to be confirmed. For anything on this page, write to privacy@avorria.com.
            </p>

            <h2>What we collect through this site</h2>
            <ul>
              <li>What you type into the demo form: your name, work email, company, role, optional phone number, what system you run, roughly how many engineers you have, and what is not working.</li>
              <li>What you choose in the Stack Map, but only if you ask us to send it. Nothing is stored when you are just looking.</li>
              <li>Ordinary server logs, including your IP address, kept to keep the site working and secure.</li>
            </ul>
            <p>
              We do not use advertising trackers, we do not sell anything to anyone, and there is no
              consent banner because there is nothing on this site that would need one.
            </p>

            <h2>Why we collect it</h2>
            <p>
              To reply to you and to prepare for the conversation you asked for. Our lawful basis is
              legitimate interest, specifically responding to a business enquiry you chose to send us.
              Server logs are kept on the same basis, for security.
            </p>

            <h2>How long we keep it</h2>
            <p>
              Enquiries are kept for twenty four months from your last contact with us, then deleted.
              Server logs are kept for thirty days. If you become a client, your records are kept for
              as long as we work together and for six years afterwards, which is what the accounting
              rules require.
            </p>

            <h2>Who else sees it</h2>
            <ul>
              <li>Supabase, which hosts the database the form writes to.</li>
              <li>Vercel, which hosts the site.</li>
              <li>Resend, which delivers the notification email to us.</li>
            </ul>
            <p>
              That is the full list. None of them do anything with your data beyond providing the
              service to us.
            </p>

            <h2>Your rights</h2>
            <p>
              You can ask for a copy of what we hold about you, ask us to correct it, or ask us to
              delete it, and we will do it within thirty days. Write to privacy@avorria.com. If you
              are not happy with how we handled it, you can complain to the Information
              Commissioner&rsquo;s Office at ico.org.uk.
            </p>

            <h2>Changes</h2>
            <p>
              If this page changes materially, the date at the top changes with it. We will not
              change it quietly.
            </p>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
