import { ListServices } from "@/app/types/listServicesTypes";
import { getAssetPath } from "@/app/utils/assets";

const listServicesDevelopment: ListServices[] = [
  {
    title: "Aplicaciones a la Medida",
    link: "/servicios/soluciones-a-medida/",
  },
  {
    title: "Integraciones y APIs Empresariales",
    link: "/servicios/soluciones-a-medida/",
  },
  {
    title: "Modernización y Refactorización de Sistemas",
    link: "/servicios/soluciones-a-medida/",
  },
];

const listServicesBusinessIntelligence: ListServices[] = [
  {
    title: "Modelamiento de Datos y Dashboards Gerenciales",
    link: "/servicios/inteligencia-negocios/",
  },
  {
    title: "Consultoría Microsoft 365 y Automatización Empresarial",
    link: "/servicios/inteligencia-negocios/",
  },
  {
    title: "Transformación Digital y Metodologías Ágiles",
    link: "/servicios/inteligencia-negocios/",
  },
];

const listServicesUxUi: ListServices[] = [
  {
    title: "Diseño UX/UI",
    link: "/servicios/diseno/",
  },
  {
    title: "Identidad Visual y Sitios Web Corporativos",
    link: "/servicios/diseno/",
  },
  {
    title: "Optimización de Experiencia Digital",
    link: "/servicios/diseno/",
  },
];

const listServicesAutomation: ListServices[] = [
  {
    title: "Automatización de Procesos",
    link: "/servicios/automatizacion-ai/",
  },
  {
    title: "Agentes Inteligentes Empresariales",
    link: "/servicios/automatizacion-ai/",
  },
  {
    title: "Flujos Inteligentes de Negocio",
    link: "/servicios/automatizacion-ai/",
  },
];

export const services = [
  {
    title: "Soluciones Empresariales a la Medida",
    imageSrc: getAssetPath("/images/services/desarrollo.png"),
    listServices: listServicesDevelopment,
  },

  {
    title: "Automatización e Inteligencia Artificial",
    imageSrc: getAssetPath("/images/services/automatizacion.png"),
    listServices: listServicesAutomation,
  },
  {
    title: "Inteligencia de Negocio",
    imageSrc: getAssetPath("/images/services/inteligencia-negocio.png"),
    listServices: listServicesBusinessIntelligence,
  },
  {
    title: "Diseño y Experiencia Digital",
    imageSrc: getAssetPath("/images/services/diseno-service.png"),
    listServices: listServicesUxUi,
  },
];
