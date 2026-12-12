import { PageHero } from '@/components/ui';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Privacy Policy | Grittrix',
  description: `How ${site.legalName} collects, uses and protects information submitted through grittrix.com.`,
  path: '/privacy',
});

const UPDATED = '13 December 2026';

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy policy', path: '/privacy' },
        ]}
        eyebrow="Privacy"
        title="Privacy policy"
        lead={`Last updated ${UPDATED}.`}
      />
      <section className="section on-cream">
        <article className="container max-w-3xl space-y-10 text-lg leading-relaxed [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
          <section>
            <h2>Who we are</h2>
            <p>
              This website is run by {site.legalName}, {site.city}, {site.country}. For any privacy question, email{' '}
              <a href={`mailto:${site.email}`} className="link">
                {site.email}
              </a>
              .
            </p>
          </section>
          <section>
            <h2>What we collect</h2>
            <ul>
              <li>What you send us through our forms: your name, email, and optionally your phone number, company and message, plus project or job application details you choose to share.</li>
              <li>A one-way hash of your IP address, used only to stop spam and repeated submissions. We do not store the IP address itself.</li>
              <li>Anonymous usage statistics through Google Analytics, such as pages visited and device type.</li>
            </ul>
          </section>
          <section>
            <h2>How we use it</h2>
            <ul>
              <li>To reply to you and to prepare quotes or proposals you asked for.</li>
              <li>To review job applications.</li>
              <li>To understand how the website is used so we can improve it.</li>
            </ul>
            <p className="mt-3">We do not sell your information, and we do not add you to marketing lists without your permission.</p>
          </section>
          <section>
            <h2>Who processes it for us</h2>
            <ul>
              <li>Supabase stores form submissions in a secured database.</li>
              <li>Resend sends our notification and confirmation emails.</li>
              <li>Cloudflare Turnstile checks that forms are sent by people, not bots.</li>
              <li>Google Analytics measures website usage.</li>
            </ul>
          </section>
          <section>
            <h2>Your rights</h2>
            <p>
              You can ask us to show, correct or delete the information we hold about you at any time by emailing{' '}
              <a href={`mailto:${site.email}`} className="link">
                {site.email}
              </a>
              . We handle personal data in line with Uganda&rsquo;s Data Protection and Privacy Act, 2019.
            </p>
          </section>
          <section>
            <h2>Changes</h2>
            <p>If we change this policy we will update the date at the top of this page.</p>
          </section>
        </article>
      </section>
    </>
  );
}
