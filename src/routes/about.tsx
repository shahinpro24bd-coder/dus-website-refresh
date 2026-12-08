import { useT } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, SectionTitle } from "@/components/site/Layout";
import { FounderFeature } from "@/components/site/FounderSection";
import { ChairmanFeature } from "@/components/site/ChairmanSection";
import { VerifiedReports, RealPhotoGallery } from "@/components/site/VerifiedReports";
import { services } from "@/lib/site";
import { realPhotos } from "@/lib/verified-reports";
// Photos here avoid the ones shown in the news cards further down this page.
const hero1 = realPhotos.speech.image;
const about1 = realPhotos.presentation.image;
const about2 = realPhotos.baniachongEye.image;
const buildings = realPhotos.mithamoinCamp.image;
const hvacImg = realPhotos.clinic.image;
const elecImg = realPhotos.itnaScreening.image;
const plumbImg = realPhotos.session.image;
const commitImg = realPhotos.baniachongStage.image;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Dristy Unnayan Sangstha (DUS) Dhaka" },
      { name: "description", content: "Learn about Dristy Unnayan Sangstha (DUS), a non-profit in Dhaka founded in 2010 and registered in 2011, giving free eye treatment to poor people." },
      { property: "og:title", content: "About Dristy Unnayan Sangstha (DUS)" },
      { property: "og:description", content: "Unite For Sight — free eye care for the poor in Bangladesh." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const pillars = [
  { letter: "T", word: "Treatment", img: hvacImg, alt: realPhotos.clinic.alt, text: "Free eye camps and a free Friday OPD where poor patients are examined and treated.", items: ["Eye camps", "Friday OPD", "Medicine"] },
  { letter: "S", word: "Surgery", img: elecImg, alt: realPhotos.itnaScreening.alt, text: "Free cataract operations with lens at partner eye hospitals, funded by Dutch-Bangla Bank.", items: ["Cataract", "Lens (IOL)", "Follow-up"] },
  { letter: "A", word: "Awareness", img: plumbImg, alt: realPhotos.session.alt, text: "Glaucoma screening, school sight testing and eye health seminars to prevent blindness.", items: ["Glaucoma", "Schools", "Seminars"] },
];

const approach = [
  { icon: "fa-comments", title: "Reach Out", text: "We go to villages, schools and slums to find people who need eye care." },
  { icon: "fa-search", title: "Examine", text: "Eye doctors check every patient and find the right treatment." },
  { icon: "fa-file-signature", title: "Register", text: "Patients for surgery bring NID, a photo and mobile numbers to register." },
  { icon: "fa-hand-holding-medical", title: "Treat For Free", text: "Medicine, spectacles or surgery are given free to needy patients." },
  { icon: "fa-handshake", title: "Follow Up", text: "We check patients again and keep records of every case." },
];

const clients = ["Abdul Wadud Chowdhury", "Sabbir Ahmed Khan", "Dr. Md Shaheen Reza Chowdhury", "Mahida Chowdhury", "Jahid Hasan Chowdhury", "S M Ataur Rahman (Late)", "Dr Abdul Salek", "Nazmul Hasan Chowdhury", "Nurun Nabi Chowdhury (Late)", "Sajeda Nazneen Bhuiyan", "Arifa Chowdhury", "Md Sulaiman", "Md Kamal Anwar", "Mohd Shahab Uddin", "Shakhawat Hossain Piplu", "Dr Sohel Reza Chowdhury", "Abu Taher Santu", "Azizul Haque", "Manowar Jahan", "Mohd Nurul Alam", "Dr Md Nazmul Haq Kollol", "Dr Fatima Akter Ruby", "Dr Md Afzal Mahfuzullah", "Dr Saud Al Faysal", "Mir Rasal Hossain", "Jaydeep Kumer Deb", "Kamrul Hasan Babu", "Ziaur Rahman Zia", "Dr Mahmuda Akter", "Dr Sanjida Tanjin Khan", "Dr Intesar Alam", "Dr Kh Asraful Munim", "Md Mojibur Rahman", "Dr Intesar Faruque", "Afrida Nawar Jaman", "Chy Albab Kadir"];

const council = [
  { name: "Abdul Wadud Chowdhury", role: "Chairman" },
  { name: "Prof. Dr. Sohel Reza Chowdhury", role: "Vice Chairman" },
  { name: "Mahida Chowdhury", role: "Vice Chairman" },
  { name: "Dr. Md. Shaheen Reza Chowdhury", role: "Secretary General (2018–2020)", founder: true },
  { name: "Md. Kamal Anwar", role: "Joint Secretary General" },
  { name: "Abu Taher Santu", role: "Finance Secretary" },
  { name: "Ziaur Rahman Zia", role: "Social Welfare Secretary" },
  { name: "Kamrul Hasan Babu", role: "Office Secretary" },
  { name: "Shakhawat Hossain Piplu", role: "Member" },
  { name: "Manowar Jahan", role: "Member" },
  { name: "Dr. Fatima Akter Ruby", role: "Member" },
];

const values = [
  { icon: "fa-heart", title: "Compassion", text: "Treat every poor patient with care and respect." },
  { icon: "fa-balance-scale", title: "Honesty", text: "Use every donation openly and only for patients." },
  { icon: "fa-user-md", title: "Medical Quality", text: "Treatment by qualified eye doctors and trusted hospitals." },
  { icon: "fa-users", title: "Unity", text: "Doctors, members and partners working together — Unite For Sight." },
  { icon: "fa-chart-line", title: "Reach More People", text: "Every year we try to restore sight to more people." },
];

function About() {
  const tr = useT();
  return (
    <>
      <PageHeader title="About Us" crumb="About" image={hero1} />
      <div className="band py-5 ab-section">
        <div className="ab-gridbg" aria-hidden="true" />
        <div className="container position-relative">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="ab-media">
                <span className="ab-frame" aria-hidden="true" />
                <span className="why-tick why-tick-tl" aria-hidden="true" />
                <span className="why-tick why-tick-tr" aria-hidden="true" />
                <img className="ab-img-main" src={about1} alt={realPhotos.presentation.alt} />
                <img className="ab-img-sub" src={about2} alt={realPhotos.baniachongEye.alt} />
                <span className="ab-vert" aria-hidden="true">{tr("DUS · Dhaka · Bangladesh")}</span>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="why-kicker"><span>{tr("About DUS")}</span></div>
              <h1 className="display-5 mb-3">{tr("Unite For Sight — Free Eye Care For Those Who Need It Most")}</h1>
              <p className="ab-lead mb-4">{tr("Dristy Unnayan Sangstha (DUS) Dhaka is a non-profit eye care organisation, founded in 2010 and registered on 28-07-2011 (Reg. No. Dha-08926), based at Kalabagan, Dhaka.")}</p>
              <p className="ab-text mb-3">{tr("Founded by Prof. Dr. Md. Shaheen Reza Chowdhury (MBBS, DO, FCPS – Eye), Founder & Executive Director and Professor of Ophthalmology at Dhaka National Medical College & Hospital, and chaired by Engineer Abdul Wadud Chowdhury, DUS gives free eye treatment to poor and needy people.")}</p>
              <p className="ab-text mb-4">{tr("We run free eye camps, the weekly Anwar Hossain Free Friday OPD, free cataract surgery with Dutch-Bangla Bank PLC, glaucoma screening, school sight testing, eye seminars and merit scholarships.")}</p>
              <Link className="btn btn-primary py-3 px-5" to="/contact">{tr("Contact Us")}</Link>
            </div>
          </div>
        </div>
      </div>

      <FounderFeature />
      <ChairmanFeature />

      <div className="band py-5">
        <div className="container">
          <SectionTitle kicker="Executive Council" title="The People Who Lead DUS" />
          <div className="row g-4 mb-5">
            <div className="col-12">
              <div className="agm-story h-100">
                <div className="agm-story-head">
                  <span className="agm-story-icon" style={{ width: 84, height: 84, flexShrink: 0 }}><i className="fa fa-users" /></span>
                  <div><small>{tr("Executive Council 2018 – 2020")}</small><h4 className="mb-0">{tr("Eleven Members, Approved By The Government")}</h4></div>
                </div>
                <ul className="fnd-council mb-0">
                  {council.map((m) => (
                    <li key={m.name} className={m.founder ? "is-founder" : ""}>
                      <span>{tr(m.name)}</span><em>{tr(m.role)}</em>
                    </li>
                  ))}
                </ul>
                <p className="fnd-council-note mb-0">{tr("Listed in the Department of Social Services letter approving the DUS executive council (Reg. No. Dha-08926).")}</p>
              </div>
            </div>
          </div>


        </div>
      </div>

      <VerifiedReports full />
      <RealPhotoGallery exclude={[hero1, about1, about2, buildings, hvacImg, elecImg, plumbImg, commitImg]} />

      <div className="abx-marquee" aria-hidden="true">
        <div className="abx-marquee-track">
          {[...services, ...services].map((sv, i) => (
            <span key={i}><i className={`fa ${sv.icon}`}></i>{tr(sv.title)}</span>
          ))}
        </div>
      </div>

      <section className="abx-mv">
        <div className="container">
          <div className="abx-mv-grid">
            <div className="abx-mv-card abx-mv-card--dark">
              <span className="abx-mv-word" aria-hidden="true">{tr("Mission")}</span>
              <span className="abx-mv-icon"><i className="fa fa-bullseye"></i></span>
              <span className="ind-kicker">{tr("What drives us")}</span>
              <h2>{tr("Our Mission")}</h2>
              <p>{tr("To give free, quality eye treatment to poor and needy people, so that no one loses their sight for lack of money.")}</p>
            </div>
            <div className="abx-mv-img">
              <img src={buildings} alt={realPhotos.mithamoinCamp.alt} />
              <span className="abx-mv-tag">{tr("Mithamoin · Kishoreganj")}</span>
            </div>
            <div className="abx-mv-card">
              <span className="abx-mv-word" aria-hidden="true">{tr("Vision")}</span>
              <span className="abx-mv-icon"><i className="fa fa-eye"></i></span>
              <span className="ind-kicker">{tr("Where we're going")}</span>
              <h2>{tr("Our Vision")}</h2>
              <p>{tr("A Bangladesh free from avoidable blindness, where every person can get eye care when they need it.")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="abx-pillars">
        <div className="container">
          <div className="abx-head">
            <span className="ind-kicker">{tr("What We Do")}</span>
            <h2 className="sd-title text-white">{tr("Three Ways.")} <em>{tr("One Mission.")}</em></h2>
          </div>
          <div className="abx-pillar-grid">
            {pillars.map((pl) => (
              <div key={pl.letter} className="abx-pillar">
                <img src={pl.img} alt={pl.alt} />
                <span className="abx-pillar-shade" aria-hidden="true" />
                <span className="abx-pillar-letter">{pl.letter}</span>
                <div className="abx-pillar-body">
                  <h3>{tr(pl.word)}</h3>
                  <p>{tr(pl.text)}</p>
                  <div className="abx-pillar-tags">{pl.items.map((item) => <span key={item}>{tr(item)}</span>)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="abx-values">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <div className="abx-sticky">
                <span className="ind-kicker">{tr("Core Values")}</span>
                <h2 className="sd-title">{tr("What Guides Our Work")}</h2>
                <p>{tr("Five values shape how we serve every patient who comes to us.")}</p>
                <span className="abx-values-big" aria-hidden="true">{tr("05")}</span>
              </div>
            </div>
            <div className="col-lg-8">
              {values.map((v, i) => (
                <div key={v.title} className="abx-value">
                  <span className="abx-value-num">{tr(String(i + 1).padStart(2, "0"))}</span>
                  <span className="abx-value-icon"><i className={`fa ${v.icon}`}></i></span>
                  <div><h3>{tr(v.title)}</h3><p className="mb-0">{tr(v.text)}</p></div>
                  <i className="fa fa-arrow-right abx-value-arrow"></i>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="abx-approach">
        <div className="container">
          <div className="abx-head text-center mx-auto">
            <span className="ind-kicker">{tr("Our Approach")}</span>
            <h2 className="sd-title">{tr("How We Help Patients")}</h2>
          </div>
          <div className="abx-path">
            {approach.map((a, i) => (
              <div key={a.title} className="abx-step">
                <span className="abx-step-dot"><i className={`fa ${a.icon}`}></i></span>
                <span className="abx-step-num">{tr("Step")} {tr(String(i + 1).padStart(2, "0"))}</span>
                <h3>{tr(a.title)}</h3>
                <p className="mb-0">{tr(a.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="abx-clients">
        <div className="container">
          <div className="abx-clients-box">
            <div>
              <span className="ind-kicker">{tr("Our Members")}</span>
              <h2 className="sd-title mb-0">{tr("Doctors, engineers and well-wishers united for sight")}</h2>
            </div>
            <div className="abx-chips">
              {clients.map((c) => <span key={c}><i className="fa fa-check"></i>{tr(c)}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="abx-commit" style={{ backgroundImage: `url(${commitImg})` }}>
        <div className="container">
          <div className="abx-commit-inner">
            <i className="fa fa-quote-left abx-quote"></i>
            <span className="ind-kicker">{tr("Our Commitment")}</span>
            <p className="abx-commit-text">{tr("Many poor people go blind only because they cannot pay for treatment. We are committed to bringing free eye care to them — today, and for years to come.")}</p>
            <div className="d-flex flex-wrap gap-2 justify-content-center">
              <Link className="btn btn-primary py-3 px-5" to="/contact">{tr("Contact Us")}</Link>
              <Link className="btn ft-ghost py-3 px-5" to="/services">{tr("Explore Services")}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
