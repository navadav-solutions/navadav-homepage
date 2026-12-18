import { getAssetPath } from "@/app/utils/assets";
import { CustomerData } from "../types/customerTypes";

export const customersData: CustomerData[] = [
  {
    id: 1,
    quote: "NAVADAV optimizó nuestra operación financiera diaria. Hoy contamos con un proceso de generación de archivos de pago rápido, seguro y adaptado a nuestro proceso.",
    author: "Hernan Acevedo",
    role: "CEO de",
    company: "Intrepid",
    companyLogo: getAssetPath("/images/misc/intrepid-logo-small.svg"),
    backgroundImage: getAssetPath("/images/testimonials/intrepid-travel.png"),
  },
  {
    id: 2,
    quote: "Trabajamos en equipo para sacar adelante la página web de Fibix. El equipo entendió lo que necesitábamos y desarrolló un sitio a la medida, con un gestor de contenidos que hoy nos permite actualizar la página de forma autónoma. Valoramos su acompañamiento y el cuidado con el que llevaron el proyecto hasta el final.",
    author: "Johanna Cuello",
    role: "Gerente de Mercadeo · Grupo Empresarial Arquib",
    company: "Arquib | Fibix",
    companyLogo: getAssetPath("/images/testimonials/ARQUIB_FIBIX-COLOR.png"),
    backgroundImage: getAssetPath("/images/testimonials/ARQUIB_FIBIX-COLOR.png"),
  },
];
