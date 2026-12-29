import type { Metadata } from "next";

import { ProductPageTemplate } from "@/components/product/ProductPageTemplate";
import { WeldingModelBrowser } from "./WeldingModelBrowser";
import { content } from "./content";
import { setRequestLocale } from "next-intl/server";

export const metadata: Metadata = {
  title: "Máquina Láser 4 en 1 — Láser de Fibra VTM-4W",
  description:
    "Láser de fibra VTM-4W: soldadura, corte, limpieza y soldadura con aporte de alambre en un solo equipo. 1.5–3 kW. Funciona en acero al carbono, inoxidable, aluminio, latón, cobre y galvanizado. Sin consumibles.",
};

export default async function FourInOneLaserPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const { locale } = (await params) as { locale: "en" | "es" };
  return (
    <ProductPageTemplate data={content[locale]} hideModes hideSpecs hideConfigure>
      <WeldingModelBrowser locale={locale} />
    </ProductPageTemplate>
  );
}
