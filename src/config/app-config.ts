import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "SaaS Manager",
  version: packageJson.version,
  copyright: `© ${currentYear}, SaaS Manager.`,
  meta: {
    title: "SaaS Manager - Gestão de produtos SaaS",
    description:
      "SaaS Manager centraliza clientes, assinaturas, planos, cobrança, receita recorrente e métricas de produto para operações SaaS.",
  },
};
