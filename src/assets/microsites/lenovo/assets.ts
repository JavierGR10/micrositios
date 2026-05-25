import LegionBannerSecondary from './details/legion/banner-secondary.png';
import LegionFeatureMaxQ from './details/legion/feature-max-q.png';
import LegionFeatureDlss from './details/legion/feature-nvidia-dlss.png';
import LegionFeatureReflex from './details/legion/feature-nvidia-reflex.png';
import LegionFeatureRayTracing from './details/legion/feature-ray-tracing.png';
import LegionHeroBanner from './details/legion/hero-banner.png';
import LegionProductMain from './details/legion/product-main.png';
import BannerFeatured2 from './index/banner-featured-2.png';
import BannerFeatured3 from './index/banner-featured-3.png';
import BannerFeaturedProduct from './index/banner-featured-product.png';
import BannerFeatured from './index/banner-featured.png';
import BannerUs from './index/banner_nosotros.webp';
import Modal from './index/business_modal.webp';
import CataloguePreview from './index/catalogue-preview.png';
import Event1 from './index/event-1.png';
import Event2 from './index/event-2.png';
import Event3 from './index/event-3.png';
import HeroSlideIdeapad from './index/hero-slide-ideapad.webp';
import HeroSlideLegion from './index/hero-slide-legion.webp';
import HeroSlideThinkpad from './index/hero-slide-thinkpad.webp';
import Us from './index/nosotros.webp';
import Product4 from './index/producto_04.webp';
import Product5 from './index/producto_05.webp';
import Product6 from './index/producto_06.webp';
import Product7 from './index/producto_07.webp';
import Product8 from './index/producto_08.webp';
import Product9 from './index/producto_09.webp';
import Product10 from './index/producto_10.webp';
import Service1 from './index/services/servicio_1.webp';
import Service2 from './index/services/servicio_2.webp';
import Service3 from './index/services/servicio_3.webp';
import Service4 from './index/services/servicio_4.webp';
import Service5 from './index/services/servicio_5.webp';
import Service6 from './index/services/servicio_6.webp';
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
      features: [LegionFeatureDlss, LegionFeatureRayTracing, LegionFeatureReflex, LegionFeatureMaxQ],
    },
  },
} as const;
