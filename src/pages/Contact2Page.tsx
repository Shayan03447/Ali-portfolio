import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/about-1/Section4";

export default function Contact2Page() {
  return (
    <>
      <PageMeta
        title="Contact | Ali Haider"
        description="Contact Ali Haider, AI automation engineer, about automating your business with AI agents and workflows."
      />
      <div className="pt-85">
        <div className="at-banner-thumb overflow-hidden scale-up-img pt-md-0 pt-20">
          <img className="img-cover scale-up" data-speed=".8" src="/assets/imgs/pages/img-119.webp" alt="" width={1920} height={800} loading="lazy" />
        </div>
      </div>
      <Section1 />

    </>
  );
}
