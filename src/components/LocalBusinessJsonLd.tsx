import { Store } from "../data/stores";

export default function LocalBusinessJsonLd({ store }: { store: Store }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "PetStore",
    name: store.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: store.address,
      addressLocality: store.city,
      addressRegion: store.uf,
      postalCode: store.cep || "",
      addressCountry: "BR",
    },
    telephone: store.phone || "",
    url: `https://agromane.com.br/lojas/${store.slug}`,
    image: "https://agromane.com.br/img/logo.svg",
    openingHours: store.hours || [],
    sameAs: [
      "https://www.instagram.com/agropecuariadomane/",
      "https://www.facebook.com/agropecuariadomane/",
    ],
  };
  
  return (
    <script 
      type="application/ld+json" 
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} 
    />
  );
}