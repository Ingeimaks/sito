import Vista, { metadati, parametri } from "@/viste/Categoria";

// Le pagine vengono create tutte al momento della pubblicazione.
export const dynamicParams = false;

export function generateStaticParams() {
  return parametri("en");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return metadati("en", slug);
}

export default async function Pagina({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <Vista lingua="en" slug={slug} />;
}
