import Link from "next/link";

export const metadata = { title: "Serviços | AgroMané" };

export default function ServicesPage() {
  const services = [
    {
      category: "Pet Shop",
      icon: "🐕",
      items: [
        "Rações premium e super premium",
        "Petiscos e suplementos",
        "Shampoos e condicionadores",
        "Coleiras, guias e acessórios",
        "Camas, casas e brinquedos",
        "Farmácia veterinária"
      ]
    },
    {
      category: "Piscina",
      icon: "🏊‍♂️",
      items: [
        "Análise gratuita da água",
        "Produtos químicos (cloro, algicida, pH)",
        "Equipamentos para limpeza",
        "Acessórios para piscina",
        "Orientações para manutenção"
      ]
    },
    {
      category: "Jardim",
      icon: "🌱",
      items: [
        "Substratos e terras adubadas",
        "Adubos orgânicos e químicos",
        "Sementes e mudas",
        "Ferramentas de jardinagem",
        "Vasos e jardineiras",
        "Inseticidas e fungicidas"
      ]
    },
    {
      category: "Orientação Veterinária",
      icon: "🩺",
      items: [
        "Consultas veterinárias",
        "Programa de vacinação",
        "Vermifugação",
        "Controle de pulgas e carrapatos",
        "Orientações nutricionais",
        "Pequenos procedimentos"
      ]
    }
  ];

  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Nossos Serviços</h1>
        <p className="text-slate-600">
          Tudo que você precisa para cuidar do seu pet, piscina e jardim em um só lugar.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {services.map((service, index) => (
          <div key={index} className="card">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{service.icon}</span>
              <h2 className="text-xl font-semibold">{service.category}</h2>
            </div>
            <ul className="space-y-2">
              {service.items.map((item, itemIndex) => (
                <li key={itemIndex} className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="text-teal-600 mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>
            {service.category === "Orientação Veterinária" && (
              <div className="mt-4 p-3 bg-teal-50 rounded-lg">
                <p className="text-xs text-teal-800">
                  <strong>Disponível na unidade Vila Independência.</strong> Agende pelo WhatsApp.
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Diferenciais */}
      <div className="card bg-slate-50">
        <h2 className="text-xl font-semibold mb-4">Nossos Diferenciais</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="text-center">
            <div className="text-2xl mb-2">⭐</div>
            <h3 className="font-semibold">Qualidade Garantida</h3>
            <p className="text-sm text-slate-600 mt-1">
              Produtos de marcas reconhecidas e confiáveis no mercado pet.
            </p>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">🏪</div>
            <h3 className="font-semibold">7 Lojas</h3>
            <p className="text-sm text-slate-600 mt-1">
              Unidades espalhadas por Piracicaba para sua conveniência.
            </p>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">🩺</div>
            <h3 className="font-semibold">Orientação Veterinária</h3>
            <p className="text-sm text-slate-600 mt-1">
              Profissionais qualificados para cuidar da saúde do seu pet.
            </p>
          </div>
        </div>
      </div>

      {/* Links para outras páginas */}
      <div className="grid gap-4 md:grid-cols-3">
        <Link className="card hover:shadow-md transition-shadow text-center" href="/precos">
          <div className="text-3xl mb-2">💰</div>
          <h3 className="font-semibold">Ver Preços</h3>
          <p className="text-sm text-slate-600 mt-1">Confira os preços de todos os nossos produtos</p>
        </Link>
        <Link className="card hover:shadow-md transition-shadow text-center" href="/veterinario">
          <div className="text-3xl mb-2">🩺</div>
          <h3 className="font-semibold">Serviços Veterinários</h3>
          <p className="text-sm text-slate-600 mt-1">Saiba mais sobre atendimento veterinário</p>
        </Link>
        <Link className="card hover:shadow-md transition-shadow text-center" href="/lojas">
          <div className="text-3xl mb-2">📍</div>
          <h3 className="font-semibold">Nossas Lojas</h3>
          <p className="text-sm text-slate-600 mt-1">Encontre a unidade mais próxima</p>
        </Link>
      </div>
    </section>
  );
}