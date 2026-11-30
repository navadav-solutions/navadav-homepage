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
];
