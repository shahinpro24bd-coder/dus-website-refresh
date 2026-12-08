import { useT } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { services } from "@/lib/site";
import { PageHeader, SectionTitle } from "@/components/site/Layout";
import { CtaBanner, Process, ServicesGrid } from "@/components/site/Sections";
import { realPhotos } from "@/lib/verified-reports";
const hero2 = realPhotos.baniachongEye.image;
// The card grid above already shows each service's main photo, so the detail rows use other field photos.
const detailPhotos = [realPhotos.ashtagram, realPhotos.patients, realPhotos.examination, realPhotos.speech, realPhotos.child, realPhotos.workshop];

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services | Dristy Unnayan Sangstha (DUS) Dhaka" },
      { name: "description", content: "Free eye camps, free cataract surgery, glaucoma screening, Free Friday OPD, school sight testing and eye seminars by DUS Dhaka." },
      { property: "og:title", content: "Our Free Eye Care Services" },
      { property: "og:description", content: "Free eye treatment for poor and needy people." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  const tr = useT();
  return (
    <>
      <PageHeader title="Services" crumb="Services" image={hero2} />
      <ServicesGrid />
      <div className="band py-5">
        <div className="container">
          <SectionTitle kicker="Service Details" title="Free Eye Care For Poor And Needy People" />
          {services.map((s, n) => (
            <div key={s.slug} id={s.slug} className="row g-5 align-items-center mb-5">
              <div className={`col-lg-5 ${n % 2 ? "order-lg-2" : ""}`}>
                <img className="img-fluid w-100" src={detailPhotos[n]?.image ?? s.image} alt={detailPhotos[n]?.alt ?? s.imageAlt} style={{ height: 420, objectFit: "cover" }} />
              </div>
              <div className="col-lg-7">
                <h4 className="section-title">{tr(`0${n + 1}`)}</h4>
                <h1 className="display-6 mb-3">{tr(s.title)}</h1>
                <p className="mb-4">{tr(s.summary)}</p>
                <div className="row">
                  {s.items.map((it) => (
                    <div key={it} className="col-sm-6"><p><i className="fa fa-check text-primary me-3"></i>{tr(it)}</p></div>
                  ))}
                </div>
                <div className="d-flex flex-wrap gap-2 mt-2">
                  <Link to="/services/$slug" params={{ slug: s.slug }} className="btn btn-primary py-3 px-5">{tr("View Service Details")}</Link>
                  <Link to="/contact" className="btn btn-outline-primary py-3 px-4">{tr(s.cta)}</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Process />
      <CtaBanner title="Need Eye Treatment?" text="Call us or visit our Free Friday OPD at Bhuter Goli, Kalabagan — every Friday 9 AM to 12 PM." button="Contact Us" />
    </>
  );
}
