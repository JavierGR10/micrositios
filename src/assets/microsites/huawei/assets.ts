import LogoHeader from './logos/logo-header.png';
import LogoFooter from './logos/logo-footer.png';
import Banner1 from './index/banner-1.png';
import Banner2 from './index/banner-2.png';
import Banner3 from './index/banner-3.png';
import Product1 from './index/product-01.webp';
import Product2 from './index/product-02.webp';
import Product3 from './index/product-03.webp';
import Product4 from './index/product-04.webp';
import Product5 from './index/product-05.webp';
import Product6 from './index/product-06.webp';
import Service1 from './index/service-01.webp';
import Service2 from './index/service-02.webp';
import Service3 from './index/service-03.webp';
import Service4 from './index/service-04.webp';
import IdeaHubBanner from './details/ideahub/banner.webp';
import IdeaHubProduct from './details/ideahub/product-ideahub.webp';
import IdeaHubIcon1 from './details/ideahub/icon-1.webp';
import IdeaHubIcon2 from './details/ideahub/icon-2.webp';
import IdeaHubIcon3 from './details/ideahub/icon-3.webp';
import IdeaHubIcon4 from './details/ideahub/icon-4.webp';
import Mate_x7Banner from './details/mate-x7/banner.webp';
import Mate_x7Info from './details/mate-x7/info.webp';
import Mate_x7Icon1 from './details/mate-x7/icon-1.webp';
import Mate_x7Icon2 from './details/mate-x7/icon-2.webp';
import Mate_x7Icon3 from './details/mate-x7/icon-3.webp';

export const huaweiAssets = {
  logos: { header: LogoHeader, footer: LogoFooter },
  banners: [Banner1, Banner2, Banner3],
  products: [Product1, Product2, Product3, Product4, Product5, Product6],
  services: [Service1, Service2, Service3, Service4],
  details: {
    ideahub: {
      banner: IdeaHubBanner,
      product: IdeaHubProduct,
      icons: [IdeaHubIcon1, IdeaHubIcon2, IdeaHubIcon3, IdeaHubIcon4],
    },
    mateX7: {
      banner: Mate_x7Banner,
      info: Mate_x7Info,
      icons: [Mate_x7Icon1, Mate_x7Icon2, Mate_x7Icon3],
    },
  },
} as const;
