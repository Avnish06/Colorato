import React from 'react';
import { BrowserRouter, Routes, Route, } from "react-router-dom";
import Homepage from '../HomePage/HomePage'
import HomePage2 from '../HomePage2/HomePage2';
import HomePage3 from '../HomePage3/HomePage3';
import AboutUsPage from '../AboutUsPage/AboutUsPage';
import PricingPage from '../PricingPage/PricingPage';
import PortfolioPage from '../PortfolioPage/PortfolioPage';
import PortfolioSinglePage from '../PortfolioSinglePage/PortfolioSinglePage';
import TeamPage from '../TeamPage/TeamPage';
import TeamSinglePage from '../TeamSinglePage/TeamSinglePage';
import ServicePage from '../ServicePage/ServicePage';
import ServiceSinglePage from '../ServiceSinglePage/ServiceSinglePage';
import BlogPage from '../BlogPage/BlogPage';
import BlogDetails from '../BlogDetails/BlogDetails';
import ContactPage from '../ContactPage/ContactPage';
import ITServicePage from '../../pages/ITServicePage';
import WireframingPrototypingPage from '../../pages/WireframingPrototypingPage';
import UserExperienceResearchPage from '../../pages/UserExperienceResearchPage';
import Careers from '../../pages/Career';
import Testimonial from '../Testimonial/Testimonial';
import WebUIDesignPage from '../../pages/WebUIDesignPage'; 
import  DynamicWebsiteDevelopmentPage from '../../pages/DynamicWebsiteDevelopmentPage'; 
import EcommerceSolutionsPage from '../../pages/EcommerceSolutionsPage'; 
import CMSDevelopmentPage from '../../pages/CMSDevelopmentPage';  
import WebsiteMaintenancePage from '../../pages/WebsiteMaintenancePage';  
import AndroidIosDevelopmentPage from '../../pages/AndroidIosDevelopmentPage';  
import HybridAppDevelopmentPage from '../../pages/HybridAppDevelopmentPage';  
import AppUIUXPrototypingPage from '../../pages/AppUIUXPrototypingPage'; 
import SocialMediaMarketingPage from '../../pages/SocialMediaMarketingPage';  
import GoogleAdsPPCPage from '../../pages/GoogleAdsPPCPage'; 
import EmailSMSMarketingPage from '../../pages/EmailSMSMarketingPage'; 
import GraphicsDesigningPage from '../../pages/GraphicsDesigningPage';
import BrandIdentityPage from '../../pages/BrandIdentityPage';
import ProductPromotionPage from '../../pages/ProductPromotionPage';
import OnOffPageSEO from '../../pages/OnOffPageSEO';
import BlogWriting from '../../pages/BlogWriting';
import KeywordResearch from '../../pages/KeywordResearch';
import LogoBrandIdentity from '../../pages/LogoBrandIdentity';
import BrochuresBusinessCards from '../../pages/BrochuresBusinessCards';
import SocialMediaCreatives from '../../pages/SocialMediaCreatives';
import FacebookMarketing from '../../pages/FacebookMarketing';
import YouTubePromotion from '../../pages/YouTubePromotion';
import InstagramMarketing from '../../pages/InstagramMarketing';
import XPromotion from '../../pages/XPromotion';
import LinkedInPortfolio from '../../pages/LinkedInPortfolio';
import OnlineAdsManagement from '../../pages/OnlineAdsManagement';
import PayPerClickServices from '../../pages/PayPerClickServices';
import PayPerViewServices from '../../pages/PayPerViewServices';
import Clients from '../../pages/Clients';

// Admin Components
import AdminLogin from '../Admin/AdminLogin';
import AdminDashboard from '../Admin/AdminDashboard';
import AdminAboutUs from '../Admin/AdminAboutUs';
import AdminServices from '../Admin/AdminServices';
import AdminHero from '../Admin/AdminHero';
import AdminPopup from '../Admin/AdminPopup';
import PrivateRoute from '../../components/PrivateRoute';




const AllRoute = () => {

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="home" element={<Homepage />} />
          <Route path="home_software_company" element={<HomePage2 />} />
          <Route path="home_business_consulting" element={<HomePage3 />} />
          <Route path="about" element={<AboutUsPage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="portfolio_details" element={<PortfolioSinglePage />} />
          <Route path="team" element={<TeamPage />} />
          <Route path="team-single/:slug" element={<TeamSinglePage />} />
          <Route path="service" element={<ServicePage />} />
          <Route path="service-single/:slug" element={<ServiceSinglePage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog-single/:slug" element={<BlogDetails />} />
          <Route path="contact" element={<ContactPage />} />  
          <Route path="/service/:slug" element={<ServiceSinglePage />} />
          <Route path="/testimonial" element={<Testimonial />} />
          <Route path="/success-story" element={<PortfolioPage />} />
          <Route path="/it-services" element={<ITServicePage />} />
          <Route path="/wireframing-prototyping" element={<WireframingPrototypingPage />} />
          <Route path="/user-experience-research" element={<UserExperienceResearchPage />} />
          <Route path="/career" element={<Careers />} />
          <Route path="/services/web-ui-design" element={<WebUIDesignPage />} />
          <Route path="/dynamic-website-development" element={<DynamicWebsiteDevelopmentPage />} />
          <Route path="/cms-development" element={<CMSDevelopmentPage />} />
          <Route path="/website-maintenance" element={<WebsiteMaintenancePage />} />
          <Route path="/android-ios-development" element={<AndroidIosDevelopmentPage />} />
          <Route path="/hybrid-app-development" element={<HybridAppDevelopmentPage />} />
          <Route path="/app-ui-ux-prototyping" element={<AppUIUXPrototypingPage />} />
          <Route path="/social-media-marketing" element={<SocialMediaMarketingPage />} />
          <Route path="/google-ads-ppc" element={<GoogleAdsPPCPage />} /> 
          <Route path="/ecommerce-solutions" element={<EcommerceSolutionsPage />} />
          <Route path="/email-sms-marketing" element={<EmailSMSMarketingPage />} />
          <Route path="/graphics-designing" element={<GraphicsDesigningPage />} />
          <Route path="/brand-identity" element={<BrandIdentityPage />} />
          <Route path="/product-promotion" element={<ProductPromotionPage />} />
          <Route path="/product-promotion" element={<ProductPromotionPage />} />
          <Route path="/onoff-seo" element={<OnOffPageSEO />} />
          <Route path="/blog-writing" element={<BlogWriting />} />
          <Route path="/keyword-research" element={<KeywordResearch />} />
          <Route path="/logo-brand-identity" element={<LogoBrandIdentity />} />
          <Route path="/brochures-business-cards" element={<BrochuresBusinessCards />} />
          <Route path="/social-media-creatives" element={<SocialMediaCreatives />} />
          <Route path="/facebook-marketing" element={<FacebookMarketing />} />
          <Route path="/youtube-promotion" element={<YouTubePromotion />} />
          <Route path="/instagram-marketing" element={<InstagramMarketing />} />
          <Route path="/x-promotion" element={<XPromotion />} />
          <Route path="/linkedin-portfolio" element={<LinkedInPortfolio />} />
          <Route path="/online-ads-management" element={<OnlineAdsManagement />} />
          <Route path="/pay-per-click-services" element={<PayPerClickServices />} />
          <Route path="/pay-per-view-services" element={<PayPerViewServices />} />
          <Route path="/clients" element={<Clients />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/hero" element={<PrivateRoute><AdminHero /></PrivateRoute>} />
          <Route path="/admin/popup" element={<PrivateRoute><AdminPopup /></PrivateRoute>} />
          <Route path="/admin/about" element={<PrivateRoute><AdminAboutUs /></PrivateRoute>} />
          <Route path="/admin/services" element={<PrivateRoute><AdminServices /></PrivateRoute>} />
          <Route path="/admin" element={<AdminLogin />} />
          



        </Routes>
      </BrowserRouter>

    </div>
  );
}

export default AllRoute;
