import { pageMeta } from '../../lib/seo';
import PuProgramsBrowser from '../../components/PuProgramsBrowser';
import { PU_SOURCE_URL, PU_UPDATED } from '../../lib/puPrograms';

export const metadata = pageMeta({
  title: 'Undergraduate & Graduate Programs | University of the Punjab Affiliation | BIES',
  description:
    'Brilliance International Education System (BIES), PWD Campus Islamabad — affiliated college of the University of the Punjab, Lahore. Browse all Associate Degree, BS, Master’s, M.Phil/MS and Ph.D programmes of the University of the Punjab.',
  path: '/pu-programs',
});

export default function PuProgramsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow" style={{ color: '#e7a8ad' }}>
            Higher Education · University of the Punjab Affiliation
          </span>

          <h1>Undergraduate &amp; Graduate Programs</h1>

          <p>
            Brilliance International Education System, PWD Campus Islamabad — an affiliated
            college of the <strong>University of the Punjab, Lahore</strong>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="pu-notice">
            <p>
              Below is the complete catalogue of degree programmes of the University of the
              Punjab, from Associate Degree and BS up to M.Phil/MS and Ph.D, grouped by faculty.
              Programmes available at <strong>BIES PWD Campus</strong> carry an{' '}
              <span className="pu-tag pu-tag-bies">Offered at BIES</span> badge. For any other
              programme, please contact our{' '}
              <a href="/admission">admission office</a> for current availability.
            </p>
            <p className="pu-source">
              Degrees of affiliated colleges are awarded by the University of the Punjab, Lahore,
              under its rules and regulations. Programme list taken from the official{' '}
              <a href={PU_SOURCE_URL} target="_blank" rel="noreferrer">University of the Punjab website</a>{' '}
              ({PU_UPDATED}). Session variants (morning, evening, self-supporting, etc.) are shown as
              one programme.
            </p>
          </div>

          <PuProgramsBrowser />
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2>Interested in a degree programme at BIES?</h2>

          <a href="/admission" className="btn btn-light">
            Contact Admission Office
          </a>
        </div>
      </section>
    </>
  );
}
