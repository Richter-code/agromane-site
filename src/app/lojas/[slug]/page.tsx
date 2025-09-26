import { notFound } from "next/navigation";
import { stores } from "../../../data/stores";
import WhatsAppButton from "../../../components/WhatsAppButton";
import LocalBusinessJsonLd from "../../../components/LocalBusinessJsonLd";

export function generateStaticParams() {
  return stores.map(s => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const s = stores.find(x => x.slug === params.slug);
  return {
    title: s ? `${s.name} | AgroMané` : "Loja | AgroMané",
    description: s ? `${s.address}, ${s.neighborhood} — ${s.city}/${s.uf}` : "Detalhe da loja",
  };
}

export default function StorePage({ params }: { params: { slug: string }}) {
  const s = stores.find(x => x.slug === params.slug);
  if (!s) return notFound();
  
  return (
    <section className="space-y-6">
      <LocalBusinessJsonLd store={s} />
      <div>
        <h1 className="text-3xl font-bold mb-2">{s.name}</h1>
        <p className="text-slate-600 text-lg">{s.address} • {s.neighborhood} — {s.city}/{s.uf}</p>
        {s.cep && <p className="text-slate-500">CEP: {s.cep}</p>}
      </div>

      {/* Informações principais */}
      <div className="card">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold mb-3">Informações de Contato</h3>
            <div className="space-y-3">
              {s.phone && (
                <div className="flex items-center gap-3">
                  <span className="text-lg">📞</span>
                  <div>
                    <p className="font-medium">Telefone</p>
                    <p className="text-slate-600">{s.phone}</p>
                  </div>
                </div>
              )}
              {s.whatsapp && (
                <div className="flex items-center gap-3">
                  <span className="text-lg">💬</span>
                  <div>
                    <p className="font-medium">WhatsApp</p>
                    <p className="text-slate-600">{s.whatsapp}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-3">Horário de Funcionamento</h3>
            <div className="space-y-1 text-slate-600">
              {s.hours?.map((hour, index) => (
                <p key={index}>{hour}</p>
              )) || <p>A confirmar - consulte pelo WhatsApp</p>}
            </div>
          </div>
        </div>
        
        {/* Botões de ação */}
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={s.mapsUrl} target="_blank" className="btn border border-slate-300">
            📍 Abrir no Google Maps
          </a>
          {s.phone && (
            <a className="btn border border-slate-300" href={`tel:${s.phone.replace(/\D/g,"")}`}>
              📞 Ligar
            </a>
          )}
          <WhatsAppButton phone={s.whatsapp} message={`Olá! Gostaria de informações sobre a loja ${s.name}.`} />
        </div>
      </div>

      {/* Especialidades */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-3">Serviços Disponíveis</h3>
        <div className="flex flex-wrap gap-2">
          <span className="badge">Pet Shop</span>
          <span className="badge">Produtos para Piscina</span>
          <span className="badge">Jardinagem</span>
          {s.hasVet && <span className="badge bg-teal-100 text-teal-800">Orientação Veterinária</span>}
        </div>
        
        {s.hasVet && (
          <div className="mt-4 p-4 bg-teal-50 rounded-lg">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🩺</span>
              <div>
                <h4 className="font-semibold text-teal-900">Orientação Veterinária</h4>
                <p className="text-sm text-teal-800 mt-1">
                  Esta unidade conta com atendimento veterinário especializado. 
                  Consulte horários e agende pelo WhatsApp.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mapa */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-3">Localização</h3>
        <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-100">
          <iframe 
            className="w-full h-full border-0"
            src={`https://www.google.com/maps?q=${encodeURIComponent(s.address + ", " + s.city)}&output=embed`}
            loading="lazy"
            title={`Localização de ${s.name}`}
          />
        </div>
        <p className="text-sm text-slate-500 mt-2">
          * Clique no botão &quot;Abrir no Google Maps&quot; acima para obter direções detalhadas.
        </p>
      </div>

      {/* Call to Action */}
      <div className="card bg-teal-50 text-center">
        <h3 className="text-xl font-semibold text-teal-900 mb-2">Visite Nossa Loja</h3>
        <p className="text-teal-800 mb-4">
          Nossa equipe está pronta para atender você e seu pet da melhor forma possível.
        </p>
        <div className="flex justify-center gap-3">
          <a href={s.mapsUrl} target="_blank" className="btn bg-teal-700 text-white">
            Como Chegar
          </a>
          <WhatsAppButton 
            phone={s.whatsapp} 
            message={`Olá! Gostaria de mais informações sobre a loja ${s.name}.`}
            variant="outline" 
          />
        </div>
      </div>
    </section>
  );
}