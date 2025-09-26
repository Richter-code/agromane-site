import Link from "next/link";
import { products, categories } from "../data/products";
import { formatPrice } from "../lib/utils";
import { Star, Shield, Award, Heart, MapPin, Phone, Users, CheckCircle, ArrowRight, Sparkles } from "lucide-react";

export default function HomePage() {
  // Produtos em destaque (mais populares)
  const featuredProducts = products.filter(p => 
    ['racao-golden-adulto-15kg', 'vacina-v10-caes', 'cloro-granulado-10kg', 'substrato-carolina-40l', 'consulta-veterinaria', 'racao-royal-canin-gatos-10kg']
    .includes(p.id)
  );

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section text-white py-20 relative">
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="h-6 w-6 text-yellow-300" />
                <span className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-1 text-sm font-medium">
                  Mais de 25 anos de tradição
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-black mb-6 leading-tight">
                A Pet Shop
                <span className="block text-yellow-300">Premium</span>
                de Piracicaba
              </h1>
              
              <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-lg">
                Mais de <strong>1.000 produtos</strong> premium para seu pet, 
                <strong className="text-yellow-300"> 7 lojas </strong> 
                estratégicas e orientação veterinária especializada.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link className="btn-primary text-lg px-8 py-4" href="/precos">
                  <Sparkles className="h-5 w-5 mr-2" />
                  Ver Produtos Premium
                </Link>
                <Link className="btn-outline bg-white/10 border-white/30 text-white hover:bg-white/20" href="/veterinario">
                  <Heart className="h-5 w-5 mr-2" />
                  Serviços Veterinários
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
                <div className="text-center">
                  <div className="text-3xl font-black text-yellow-300">7</div>
                  <div className="text-sm text-white/80">Lojas</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black text-yellow-300">1000+</div>
                  <div className="text-sm text-white/80">Produtos</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black text-yellow-300">25+</div>
                  <div className="text-sm text-white/80">Anos</div>
                </div>
              </div>
            </div>

            <div className="relative lg:block hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-3xl transform rotate-6"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">🐕</div>
                  <h3 className="text-2xl font-bold mb-2">Seu Pet Merece o Melhor</h3>
                  <p className="text-white/90">Produtos premium de marcas reconhecidas mundialmente</p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-yellow-300" />
                    <span>Rações super premium</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-yellow-300" />
                    <span>Orientação veterinária</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-yellow-300" />
                    <span>Entrega rápida</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categorias Premium */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
        <div className="container">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 rounded-full px-4 py-2 mb-4">
              <Star className="h-4 w-4" />
              <span className="text-sm font-medium">Categorias Premium</span>
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-4">
              Tudo que Seu Pet Precisa
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Produtos cuidadosamente selecionados das melhores marcas do mercado
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category) => (
              <Link 
                key={category.id} 
                href={`/precos?categoria=${category.id}`} 
                className="category-card group"
              >
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{category.name}</h3>
                <p className="text-slate-600 mb-6">
                  {category.id === 'pet' && 'Rações premium, acessórios e farmácia especializada'}
                  {category.id === 'piscina' && 'Produtos químicos e análise profissional da água'}
                  {category.id === 'jardim' && 'Substratos nobres, adubos e ferramentas premium'}
                  {category.id === 'veterinario' && 'Consultas, vacinas e medicamentos veterinários'}
                </p>
                <div className="flex items-center text-teal-600 font-medium group-hover:text-teal-700">
                  <span>Ver produtos</span>
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Produtos em Destaque */}
      <section className="py-20">
        <div className="container">
          <div className="flex items-center justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 rounded-full px-4 py-2 mb-4">
                <Award className="h-4 w-4" />
                <span className="text-sm font-medium">Mais Vendidos</span>
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-4">
                Produtos em Destaque
              </h2>
              <p className="text-xl text-slate-600">
                Os favoritos dos nossos clientes e seus pets
              </p>
            </div>
            <Link 
              className="btn-outline group hidden md:flex" 
              href="/precos"
            >
              Ver Todo Catálogo
              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="products-grid">
            {featuredProducts.map((product) => (
              <div 
                key={product.id} 
                className="product-card group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {product.category === 'pet' && '🐕'}
                      {product.category === 'piscina' && '🏊‍♂️'}
                      {product.category === 'jardim' && '🌱'}
                      {product.category === 'veterinario' && '🩺'}
                      <span className="badge text-xs">
                        {categories.find(c => c.id === product.category)?.name}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 mb-1 group-hover:text-teal-700 transition-colors">
                      {product.name}
                    </h3>
                    {product.brand && (
                      <p className="text-sm text-slate-500 mb-2">{product.brand}</p>
                    )}
                    <p className="text-sm text-slate-600 mb-3">{product.subcategory}</p>
                    {product.description && (
                      <p className="text-xs text-slate-500 line-clamp-2">{product.description}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div>
                    <div className="price-highlight">{formatPrice(product.price)}</div>
                    <div className="text-xs text-slate-500">{product.unit}</div>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="h-3 w-3 fill-current" />
                    <Star className="h-3 w-3 fill-current" />
                    <Star className="h-3 w-3 fill-current" />
                    <Star className="h-3 w-3 fill-current" />
                    <Star className="h-3 w-3 fill-current" />
                  </div>
                </div>

                {!product.available && (
                  <div className="absolute top-3 right-3">
                    <span className="badge-error text-xs">Indisponível</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12 md:hidden">
            <Link className="btn-primary" href="/precos">
              Ver Todo Catálogo
            </Link>
          </div>
        </div>
      </section>

      {/* Serviço Veterinário Premium */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-emerald-50">
        <div className="container">
          <div className="card-elevated max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 rounded-full px-4 py-2 mb-6">
                  <Heart className="h-4 w-4" />
                  <span className="text-sm font-medium">Cuidado Premium</span>
                </div>
                <h2 className="text-3xl font-black text-slate-900 mb-4">
                  Orientação Veterinária Especializada
                </h2>
                <p className="text-lg text-slate-600 mb-6">
                  Profissionais qualificados na unidade <strong className="text-teal-700">Vila Independência</strong>. 
                  Consultas, vacinas, procedimentos e atendimento de emergência para seu melhor amigo.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-teal-600" />
                    <span className="text-slate-700">Consultas especializadas</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-teal-600" />
                    <span className="text-slate-700">Programa completo de vacinação</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-teal-600" />
                    <span className="text-slate-700">Atendimento de emergência</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-teal-600" />
                    <span className="text-slate-700">Orientações nutricionais</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link className="btn-primary" href="/veterinario">
                    <Heart className="h-5 w-5 mr-2" />
                    Ver Serviços Veterinários
                  </Link>
                  <Link className="btn-outline" href="/lojas/vila-independencia">
                    <MapPin className="h-5 w-5 mr-2" />
                    Unidade Vila Independência
                  </Link>
                </div>
              </div>

              <div className="order-1 md:order-2 text-center">
                <div className="relative">
                  <div className="text-8xl mb-6">🩺</div>
                  <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    Premium
                  </div>
                </div>
                <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6">
                  <div className="text-sm text-slate-600 mb-2">A partir de</div>
                  <div className="text-3xl font-black text-teal-700">R$ 45,00</div>
                  <div className="text-sm text-slate-500">Consulta especializada</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4">
              Por que Escolher a AgroMané?
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Tradição, qualidade e amor pelos animais em cada atendimento
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                <Award className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Tradição de 25+ Anos</h3>
              <p className="text-slate-600">
                Mais de duas décadas cuidando dos pets de Piracicaba com dedicação e carinho familiar.
              </p>
            </div>

            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                <Shield className="h-10 w-10 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Produtos Premium</h3>
              <p className="text-slate-600">
                Apenas marcas reconhecidas mundialmente e produtos de altíssima qualidade para seu pet.
              </p>
            </div>

            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                <Users className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Atendimento Especializado</h3>
              <p className="text-slate-600">
                Equipe treinada e apaixonada por animais, sempre pronta para oferecer as melhores soluções.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-black mb-6">
              Visite a Loja Mais Próxima de Você
            </h2>
            <p className="text-xl text-slate-300 mb-10">
              7 lojas estrategicamente localizadas em Piracicaba para oferecer 
              comodidade e atendimento personalizado para você e seu pet.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link className="btn-primary text-lg px-8 py-4" href="/lojas">
                <MapPin className="h-5 w-5 mr-2" />
                Encontrar Minha Loja
              </Link>
              <Link className="btn-secondary text-lg px-8 py-4" href="/contato">
                <Phone className="h-5 w-5 mr-2" />
                Falar no WhatsApp
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
