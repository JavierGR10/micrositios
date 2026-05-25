import Banner1 from './index/banner-1.png';
import Banner2 from './index/banner-2.png';
import Banner3 from './index/banner-3.png';
import Banner4 from './index/banner-4.png';
import BannerPopup from './index/banner-popup.png';
import BannerProduct from './index/banner-product-1.png';
import CataloguePreview from './index/catalogue-preview.png';
import LogoFooter from './index/logo-footer.png';
import LogoHeader from './index/logo-header.png';
import ProductDesktop from './index/product-desktop.png';
import ProductHeadset from './index/product-headset.png';
import ProductLaptop from './index/product-laptop.png';
import ProductMonitor from './index/product-monitor.png';
import ProductMouse from './index/product-mouse.png';
import ProductPortatil from './index/product-portatil.png';
import Service1 from './index/service-1.png';
import Service2 from './index/service-2.png';
import Service3 from './index/service-3.png';
import VideoDell from './index/video.mp4';
import BannerVideoDell from './index/banner_video.mp4';
import BannerUs from './index/banner-us.png';
import VideoUs from './index/nosotros.mp4';

import LaptopDellEleganceColors from './details/laptop-dell/elegance-colors.png';
import LaptopDellHighPerformance from './details/laptop-dell/high-performance.png';
import LaptopDellHero from './details/laptop-dell/laptop-dell-hero.png';
import LaptopDellModels from './details/laptop-dell/models.png';
import LaptopDellPorts2 from './details/laptop-dell/ports-and-slots-2.png';
import LaptopDellPorts from './details/laptop-dell/ports-and-slots.png';
import LaptopDellTechnologyGameBottom from './details/laptop-dell/technology-game-bottom-image.png';
import LaptopDellTechnologyGame from './details/laptop-dell/technology-game.png';

export const dellAssets = {
  logo: { header: LogoHeader, footer: LogoFooter },
  banner: {
    popup: BannerPopup,
    product: BannerProduct,
    catalogue: CataloguePreview,
    about: BannerUs,
  },
  hero: {
    bgPromo: Banner1,
    bgSlide: Banner2,
    videoPoster: Banner4,
    video: BannerVideoDell,
  },
  products: [ProductLaptop, ProductPortatil, ProductMouse, ProductDesktop, ProductMonitor, ProductHeadset],
  services: [Service1, Service2, Service3],
  video: { promo: VideoDell, about: VideoUs },
  details: {
    laptopDell: {
      hero: LaptopDellHero,
      models: LaptopDellModels,
      highPerformance: LaptopDellHighPerformance,
      ports: [LaptopDellPorts, LaptopDellPorts2],
      eleganceColors: LaptopDellEleganceColors,
      technologyGame: LaptopDellTechnologyGame,
      technologyGameBottom: LaptopDellTechnologyGameBottom,
    },
  },
} as const;
