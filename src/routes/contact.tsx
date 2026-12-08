import { useT } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { company } from "@/lib/site";
import { PageHeader } from "@/components/site/Layout";
import { ContactLine, QuoteForm } from "@/components/site/Sections";
import { realPhotos } from "@/lib/verified-reports";
const hero1 = realPhotos.baniachongStage.image;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | Dristy Unnayan Sangstha (DUS) Dhaka" },
      { name: "description", content: "Contact Dristy Unnayan Sangstha (DUS), 4 Circular Road, Bhuter Goli, Kalabagan, Dhaka. Mobile 01611-150748." },
      { property: "og:title", content: "Contact DUS Dhaka" },
      { property: "og:description", content: "Free eye care — we are here to help." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const tr = useT();
  return (
    <>
      <PageHeader title="Contact" crumb="Contact" image={hero1} />
      <div className="band py-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6">
              <h4 className="section-title">{tr("Contact Us")}</h4>
              <h1 className="display-5 mb-4">{tr("We Are Here To Help Your Eyes")}</h1>
              <p className="mb-4">{tr("Need free eye treatment, cataract surgery, or want to join us as a member, volunteer or donor? Call us, visit our office, or send a message below.")}</p>
              <div className="row g-4">
                <ContactLine icon="fa-map-marker-alt" label="Our Office" value={company.address} />
                <ContactLine icon="fa-phone-alt" label="Call Us Now" value={company.phone} href={company.phoneHref} />
                <ContactLine icon="fa-whatsapp" brand label="WhatsApp" value="Chat With Us" href={company.whatsappHref} />
                <ContactLine icon="fa-envelope-open" label="Mail Us Now" value={company.email} href={`mailto:${company.email}`} />
                <ContactLine icon="fa-clock" label="Free Friday OPD" value={company.hours} />
              </div>
            </div>
            <div className="col-lg-6">
              <h3 className="mb-4">{tr("Send Us a Message")}</h3>
              <QuoteForm />
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid pt-5 px-0">
        <iframe title="DUS location map" className="w-100" style={{ height: 450, border: 0 }}
          src="https://www.google.com/maps?q=Circular+Road,+Kalabagan,+Dhaka&output=embed"></iframe>
      </div>
    </>
  );
}
