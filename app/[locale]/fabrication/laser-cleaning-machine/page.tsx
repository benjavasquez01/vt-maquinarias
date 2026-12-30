import type { Metadata } from "next";

import { ProductPageTemplate } from "@/components/product/ProductPageTemplate";
import { CleaningModelBrowser } from "./CleaningModelBrowser";
import { content } from "./content";
import { setRequestLocale } from "next-intl/server";

export const metadata: Metadata = {
  title: "Máquina de Limpieza Láser",
  description:
    "Sistemas de limpieza láser de fibra de onda continua, 1,5–3 kW. Elimina óxido, recubrimientos y óxidos sin químicos, sin chorro abrasivo y sin daño al sustrato. Soporte en Chile incluido.",
};

export default async function LaserCleaningPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const { locale } = (await params) as { locale: "en" | "es" };
  return (
    <ProductPageTemplate data={content[locale]} hideSpecs hideConfigure>
      <CleaningModelBrowser locale={locale} />
    </ProductPageTemplate>
  );
}
