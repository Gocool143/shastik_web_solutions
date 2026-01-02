import { Helmet } from "react-helmet-async";
import HeroSection from "@/components/home/HeroSection";
import ServicesOverview from "@/components/home/ServicesOverview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import PortfolioPreview from "@/components/home/PortfolioPreview";
import ClientBenefits from "@/components/home/ClientBenefits";
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";
import ServiceArea from "@/components/home/ServiceArea";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Shastik Web Solutions - Website Development Agency in Salem & Elampillai | Service All Around Tamil Nadu</title>
        <meta
          name="description"
          content="Professional website design & development agency for businesses. Based in Elampillai, Salem, we serve clients all around Tamil Nadu. Affordable, mobile-friendly websites for textile shops, clinics & manufacturers."
        />
        <meta
          name="keywords"
          content="Website development agency Salem, Web design company Elampillai, Business website Tamil Nadu, Best web developers in Tamil Nadu, Professional web design agency"
        />
        <link rel="canonical" href="https://shastikweb.com" />
      </Helmet>

      <LocalBusinessSchema />

      <main>
        <HeroSection />
        <ServicesOverview />
        <WhyChooseUs />
        <ServiceArea />
        <PortfolioPreview />
        <ClientBenefits />
      </main>
    </>
  );
};

export default Index;
