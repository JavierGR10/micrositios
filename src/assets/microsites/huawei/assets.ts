import LogoHeader from './logo_huawei.png';
import LogoFooter from './logo_huawei_footer.png';
import Banner1 from './banner_huawei_1.png';
import Banner2 from './banner_huawei_2.png';
import Banner3 from './banner_huawei_3.png';
import Product1 from './producto_01.webp';
import Product2 from './producto_02.webp';
import Product3 from './producto_03.webp';
import Product4 from './producto_04.webp';
import Product5 from './producto_05.webp';
import Product6 from './producto_06.webp';
import Service1 from './servicio_01.webp';
import Service2 from './servicio_02.webp';
import Service3 from './servicio_03.webp';
import Service4 from './servicio_04.webp';
import IdeaHubBanner from './details/ideahub/banner.webp';
import IdeaHubProduct from './details/ideahub/producto_ideahub.webp';
import IdeaHubIcon1 from './details/ideahub/icono_1.webp';
import IdeaHubIcon2 from './details/ideahub/icono_2.webp';
import IdeaHubIcon3 from './details/ideahub/icono_3.webp';
import IdeaHubIcon4 from './details/ideahub/icono_4.webp';
import Mate_x7Banner from './details/mate_x7/banner.webp';
import Mate_x7Info from './details/mate_x7/info.webp';
import Mate_x7Icon1 from './details/mate_x7/icono_1.webp';
import Mate_x7Icon2 from './details/mate_x7/icono_2.webp';
import Mate_x7Icon3 from './details/mate_x7/icono_3.webp';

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
