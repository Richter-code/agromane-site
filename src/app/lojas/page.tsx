import Link from "next/link";
import { stores } from "../../data/stores";
import { MapPin, Phone, Clock, Star, Users, Award, Navigation } from "lucide-react";

export const metadata = { title: "Lojas | AgroMané" };

export default function LojasPage() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-teal-600 to-emerald-600 text-white py-20 rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <MapPin className="h-4 w-4" />
              <span className="text-sm font-medium">7 Lojas em Piracicaba</span>
            </div>
            <h1 className="text-5xl font-black mb-6">
              Encontre a Loja
              <span className="block text-yellow-300">Mais Próxima</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Estrategicamente localizadas para oferecer comodidade e atendimento personalizado 
              para você e seu pet em toda Piracicaba.
            </p>
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-12 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl font-black text-yellow-300 mb-2">7</div>
              <div className="text-sm text-white/80">Lojas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-yellow-300 mb-2">25+</div>
              <div className="text-sm text-white/80">Anos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-yellow-300 mb-2">1000+</div>
              <div className="text-sm text-white/80">Produtos</div>
            </div>
          </div>
        </div>
      </section>

      {/* Lista de Lojas */}
      <section>
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 rounded-full px-4 py-2 mb-4">
            <Star className="h-4 w-4" />
            <span className="text-sm font-medium">Nossas Unidades</span>
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Lojas AgroMané
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Cada unidade oferece atendimento especializado com produtos premium 
            para pet, piscina e jardim
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {stores.map((store) => (
            <div key={store.slug} className="card-elevated group hover:shadow-2xl transition-all duration-300">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h2 className="text-2xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                      {store.name}
                    </h2>
                    {store.hasVet && (
                      <span className="badge-premium">
                        🩺 Veterinário
                      </span>
                    )}
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700">{store.address}</span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-teal-600 flex-shrink-0" />
                      {store.phone ? (
                        <a 
                          href={`tel:${store.phone}`} 
                          className="text-slate-700 hover:text-teal-700 transition-colors"
                        >
                          {store.phone}
                        </a>
                      ) : store.whatsapp ? (
                        <a 
                          href={`https://wa.me/55${store.whatsapp.replace(/\D/g, '')}`}
                          className="text-slate-700 hover:text-teal-700 transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {store.whatsapp} (WhatsApp)
                        </a>
                      ) : (
                        <span className="text-slate-500">A definir</span>
                      )}
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                      <div className="text-slate-700">
                        {store.hours ? (
                          store.hours.map((hour, index) => (
                            <div key={index} className={index === 0 ? "font-medium" : ""}>
                              {hour}
                            </div>
                          ))
                        ) : (
                          <div>Seg-Sáb: 08:00-18:00</div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Destaques da loja */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="badge">Pet Premium</span>
                    <span className="badge">Piscina</span>
                    <span className="badge">Jardim</span>
                    {store.hasVet && <span className="badge-success">Veterinário</span>}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link 
                      className="btn-primary group/btn" 
                      href={`/lojas/${store.slug}`}
                    >
                      <Navigation className="h-4 w-4 mr-2" />
                      Ver Detalhes
                    </Link>
                    <a 
                      className="btn-outline"
                      href={`https://wa.me/55${(store.whatsapp || store.phone || '1932210000').replace(/\D/g, '')}?text=Olá! Gostaria de saber mais sobre os produtos da loja ${store.name}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      WhatsApp
                    </a>
                  </div>
                </div>

                <div className="ml-6 text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-teal-100 to-teal-200 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <MapPin className="h-10 w-10 text-teal-600" />
                  </div>
                  <div className="flex items-center gap-1 justify-center text-yellow-500">
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Serviços Especiais */}
      <section className="bg-gradient-to-br from-slate-50 to-white py-16 rounded-3xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 rounded-full px-4 py-2 mb-4">
            <Award className="h-4 w-4" />
            <span className="text-sm font-medium">Serviços Especiais</span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4">
            Mais que uma Pet Shop
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Oferecemos serviços especializados para cuidar de todos os aspectos 
            da vida do seu pet e do seu lar
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-100 to-red-200 rounded-2xl mb-4">
              <span className="text-2xl">🩺</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Orientação Veterinária
            </h3>
            <p className="text-slate-600 mb-4">
              Atendimento completo na unidade Vila Independência com profissionais especializados.
            </p>
            <Link className="text-teal-700 hover:text-teal-800 font-medium" href="/veterinario">
              Ver serviços →
            </Link>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl mb-4">
              <span className="text-2xl">🏊‍♂️</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Análise de Água
            </h3>
            <p className="text-slate-600 mb-4">
              Análise profissional da água da sua piscina com orientação completa de tratamento.
            </p>
            <Link className="text-teal-700 hover:text-teal-800 font-medium" href="/precos?categoria=piscina">
              Ver produtos →
            </Link>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl mb-4">
              <span className="text-2xl">🌱</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Consultoria de Jardim
            </h3>
            <p className="text-slate-600 mb-4">
              Orientação especializada para o cuidado das suas plantas e jardim.
            </p>
            <Link className="text-teal-700 hover:text-teal-800 font-medium" href="/precos?categoria=jardim">
              Ver produtos →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center bg-slate-900 text-white py-16 rounded-3xl">
        <h2 className="text-3xl font-black mb-4">
          Precisa de Ajuda para Escolher?
        </h2>
        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
          Nossa equipe especializada está pronta para atender você e seu pet 
          com carinho e dedicação em qualquer uma das nossas unidades.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            className="btn-primary text-lg px-8 py-4"
            href="https://wa.me/551932210000?text=Olá! Gostaria de saber mais sobre as lojas AgroMané."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Phone className="h-5 w-5 mr-2" />
            Falar no WhatsApp
          </a>
          <Link className="btn-secondary text-lg px-8 py-4" href="/contato">
            <Users className="h-5 w-5 mr-2" />
            Outras Formas de Contato
          </Link>
        </div>
      </section>
    </div>
  );
}