import LegionBannerSecondary from './details/legion/banner-secondary.png';
import Feature4 from './details/legion/feature-max-q.png';
import Feature1 from './details/legion/feature-nvidia-dlss.png';
import Feature3 from './details/legion/feature-nvidia-reflex.png';
import Feature2 from './details/legion/feature-ray-tracing.png';
import Feature5 from './details/legion/feature-purlight.webp';
import Feature6 from './details/legion/feature-gamepass.webp';
import LegionHeroBanner from './details/legion/hero-banner.png';
import LegionProductMain from './details/legion/product-main.png';
import BannerFeatured2 from './index/banner-featured-2.png';
import BannerFeatured3 from './index/banner-featured-3.png';
import BannerFeaturedProduct from './index/banner-featured-product.png';
import BannerFeatured from './index/banner-featured.png';
import BannerUs from './index/banner-nosotros.webp';
import Modal from './index/business-modal.webp';
import CataloguePreview from './index/catalogue-preview.png';
import Event1 from './index/event-1.png';
import Event2 from './index/event-2.png';
import Event3 from './index/event-3.png';
import HeroSlideIdeapad from './index/hero-slide-ideapad.webp';
import HeroSlideLegion from './index/hero-slide-legion.webp';
import HeroSlideThinkpad from './index/hero-slide-thinkpad.webp';
import Us from './index/nosotros.webp';
import Product4 from './index/product-04.webp';
import Product5 from './index/product-05.webp';
import Product6 from './index/product-06.webp';
import Product7 from './index/product-07.webp';
import Product8 from './index/product-08.webp';
import Product9 from './index/product-09.webp';
import Product10 from './index/product-10.webp';
import Service1 from './index/services/service-1.webp';
import Service2 from './index/services/service-2.webp';
import Service3 from './index/services/service-3.webp';
import Service4 from './index/services/service-4.webp';
import Service5 from './index/services/service-5.webp';
import Service6 from './index/services/service-6.webp';
import LenovoVideo from './index/video.mp4';
import LogoHeader from './logos/logo-header.png';

export const lenovoAssets = {
  logo: LogoHeader,
  heroSlides: [HeroSlideThinkpad, HeroSlideIdeapad, HeroSlideLegion],
  banner: [BannerFeatured, BannerFeatured2, BannerFeatured3],
  bannerProduct: BannerFeaturedProduct,
  catalogue: CataloguePreview,
  video: LenovoVideo,
  events: [Event1, Event2, Event3],
  products: [Product4, Product5, Product6, Product7, Product8, Product9, Product10],
  services: [Service1, Service2, Service3, Service4, Service5, Service6],
  about: Us,
  bannerAbout: BannerUs,
  modal: Modal,
  details: {
    legion: {
      hero: LegionHeroBanner,
      banner: LegionBannerSecondary,
      product: LegionProductMain,
      features: [Feature1, Feature2, Feature3, Feature4, Feature5, Feature6],
    },
  },
} as const;
