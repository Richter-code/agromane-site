"use client";
import { useState } from "react";
import Link from "next/link";
import { products, categories, getProductsByCategory } from "../../data/products";
import { formatPrice } from "../../lib/utils";
import { Star, Filter, Search, ShoppingCart, Award, TrendingUp, Package } from "lucide-react";

export default function PrecosPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");
  
  let filteredProducts = selectedCategory === "all" 
    ? products 
    : getProductsByCategory(selectedCategory);

  // Filtrar por busca
  if (searchTerm) {
    filteredProducts = filteredProducts.filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.subcategory.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 to-slate-700 text-white py-20 rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-emerald-500/10"></div>
        <div className="relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Package className="h-4 w-4" />
              <span className="text-sm font-medium">Catálogo Premium</span>
            </div>
            <h1 className="text-5xl font-black mb-6">
              Nossos
              <span className="block text-yellow-300">Preços Premium</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Mais de <strong>1.000 produtos</strong> das melhores marcas com preços justos 
              e qualidade garantida em todas as nossas 7 lojas.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/60" />
              <input
                type="text"
                placeholder="Buscar produtos, marcas ou categorias..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder:text-white/60 focus:outline-none focus:border-white/40 transition-colors"
              />
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex justify-center gap-12 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl font-black text-yellow-300 mb-2">{products.length}</div>
              <div className="text-sm text-white/80">Produtos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-yellow-300 mb-2">{categories.length}</div>
              <div className="text-sm text-white/80">Categorias</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-yellow-300 mb-2">7</div>
              <div className="text-sm text-white/80">Lojas</div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section>
        <div className="flex items-center gap-4 mb-8">
          <div className="flex items-center gap-2 text-slate-700">
            <Filter className="h-5 w-5" />
            <span className="font-medium">Filtrar por categoria:</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`filter-btn ${selectedCategory === "all" ? "filter-btn-active" : ""}`}
          >
            <TrendingUp className="h-4 w-4" />
            Todos os Produtos
            <span className="badge-mini">{products.length}</span>
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`filter-btn ${selectedCategory === cat.id ? "filter-btn-active" : ""}`}
            >
              <span className="text-lg">{cat.icon}</span>
              {cat.name}
              <span className="badge-mini">{getProductsByCategory(cat.id).length}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Results Info */}
      <section className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-slate-600">
            {searchTerm ? (
              <>Resultados para <strong>&ldquo;{searchTerm}&rdquo;</strong>: </>
            ) : selectedCategory !== "all" ? (
              <>Categoria <strong>{categories.find(c => c.id === selectedCategory)?.name}</strong>: </>
            ) : (
              <>Catálogo completo: </>
            )}
            <span className="font-bold text-teal-700">{filteredProducts.length} produto{filteredProducts.length !== 1 ? 's' : ''}</span>
          </div>
        </div>

        {(searchTerm || selectedCategory !== "all") && (
          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("all");
            }}
            className="btn-outline text-sm"
          >
            Limpar Filtros
          </button>
        )}
      </section>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <section className="products-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card group">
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
                    {!product.available && (
                      <span className="badge-error text-xs">Indisponível</span>
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1 group-hover:text-teal-700 transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                  {product.brand && (
                    <p className="text-sm text-slate-500 mb-2 font-medium">{product.brand}</p>
                  )}
                  <p className="text-sm text-slate-600 mb-3">{product.subcategory}</p>
                  {product.description && (
                    <p className="text-xs text-slate-500 line-clamp-2 mb-3">{product.description}</p>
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
            </div>
          ))}
        </section>
      ) : (
        <section className="text-center py-20">
          <div className="text-6xl mb-6">🔍</div>
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            Nenhum produto encontrado
          </h3>
          <p className="text-slate-600 mb-8 max-w-md mx-auto">
            {searchTerm ? (
              <>Não encontramos produtos para &ldquo;{searchTerm}&rdquo;. Tente buscar por outros termos.</>
            ) : (
              <>Esta categoria ainda não possui produtos cadastrados.</>
            )}
          </p>
          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("all");
            }}
            className="btn-primary"
          >
            Ver Todos os Produtos
          </button>
        </section>
      )}

      {/* Premium Features */}
      <section className="bg-gradient-to-br from-teal-50 to-emerald-50 py-16 rounded-3xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 rounded-full px-4 py-2 mb-4">
            <Award className="h-4 w-4" />
            <span className="text-sm font-medium">Garantias Premium</span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4">
            Por que Comprar na AgroMané?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Mais de 25 anos oferecendo produtos premium com garantia de qualidade e atendimento especializado
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl mb-4">
              <ShoppingCart className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Preços Justos</h3>
            <p className="text-slate-600">
              Preços competitivos com qualidade garantida das melhores marcas do mercado.
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl mb-4">
              <Award className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Qualidade Premium</h3>
            <p className="text-slate-600">
              Apenas marcas reconhecidas e produtos de altíssima qualidade para seu pet.
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl mb-4">
              <Star className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Atendimento Especializado</h3>
            <p className="text-slate-600">
              Equipe treinada e apaixonada por animais, sempre pronta para orientar.
            </p>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="card-elevated bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-200">
        <div className="flex items-start gap-4">
          <div className="text-3xl">⚠️</div>
          <div>
            <h3 className="text-xl font-bold text-amber-900 mb-3">Importante</h3>
            <div className="space-y-2 text-amber-800">
              <p>• Os preços podem sofrer alterações sem aviso prévio devido a variações do mercado</p>
              <p>• Alguns produtos podem ter disponibilidade limitada</p>
              <p>• Para confirmar valores atualizados e disponibilidade, entre em contato com nossa equipe</p>
              <p>• Orientação veterinária disponível na unidade <strong>Vila Independência</strong></p>
            </div>
            <div className="flex flex-wrap gap-3 mt-6">
              <a 
                href="https://wa.me/551932210000?text=Olá! Gostaria de confirmar preços e disponibilidade de produtos."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Confirmar no WhatsApp
              </a>
              <Link 
                href="/lojas"
                className="btn-outline border-amber-300 text-amber-800 hover:bg-amber-100"
              >
                Ver Nossas Lojas
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}