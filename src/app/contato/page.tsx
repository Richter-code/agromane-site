import { stores } from "../../data/stores";
import WhatsAppButton from "../../components/WhatsAppButton";

export const metadata = { title: "Contato | AgroMané" };

export default function ContactPage() {
  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Fale Conosco</h1>
        <p className="text-slate-600">
          Entre em contato diretamente com a unidade de sua preferência pelo WhatsApp ou telefone.
        </p>
      </div>

      {/* Informações gerais */}
      <div className="card bg-teal-50">
        <h2 className="text-xl font-semibold text-teal-900 mb-3">Informações Gerais</h2>
        <div className="space-y-2 text-teal-800 text-sm">
          <p>• <strong>Horário de funcionamento:</strong> Segunda a Sábado das 8h às 18h</p>
          <p>• <strong>Orientação veterinária:</strong> Unidade Vila Independência (com agendamento)</p>
          <p>• <strong>Análise de água para piscina:</strong> Gratuita em todas as unidades</p>
          <p>• <strong>Estacionamento:</strong> Disponível em todas as lojas</p>
        </div>
      </div>

      {/* Lista de lojas */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Nossas Unidades</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {stores.map(s => (
            <div className="card" key={s.slug}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-semibold">{s.name}</h3>
                  <p className="text-sm text-slate-600">{s.address}</p>
                  <p className="text-sm text-slate-600">{s.neighborhood} — {s.city}/{s.uf}</p>
                  {s.cep && <p className="text-sm text-slate-500">CEP: {s.cep}</p>}
                </div>
                {s.hasVet && (
                  <span className="badge bg-teal-100 text-teal-800">Veterinário</span>
                )}
              </div>
              
              {/* Horários */}
              {s.hours && s.hours.length > 0 && (
                <div className="mb-3">
                  <p className="text-sm font-medium text-slate-700">Horário:</p>
                  {s.hours.map((hour, index) => (
                    <p key={index} className="text-sm text-slate-600">{hour}</p>
                  ))}
                </div>
              )}
              
              {/* Contatos */}
              <div className="flex flex-wrap gap-2">
                {s.phone && (
                  <a 
                    className="btn border border-slate-300 text-sm" 
                    href={`tel:${s.phone.replace(/\D/g,"")}`}
                  >
                    📞 {s.phone}
                  </a>
                )}
                <WhatsAppButton 
                  phone={s.whatsapp} 
                  size="sm"
                  message={`Olá! Gostaria de informações sobre a loja ${s.name}.`}
                />
                <a 
                  href={s.mapsUrl} 
                  target="_blank" 
                  className="btn border border-slate-300 text-sm"
                >
                  📍 Maps
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Formulário de dúvidas (simulado) */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Dúvidas Frequentes</h2>
        <div className="space-y-4">
          <details className="border border-slate-200 rounded-lg">
            <summary className="p-3 cursor-pointer font-medium hover:bg-slate-50">
              Qual o horário de funcionamento das lojas?
            </summary>
            <div className="p-3 pt-0 text-sm text-slate-600 border-t">
              <p>A maioria das nossas lojas funciona de segunda a sábado das 8h às 18h. 
              No entanto, recomendamos confirmar o horário específico de cada unidade pelo WhatsApp, 
              pois pode haver variações.</p>
            </div>
          </details>
          
          <details className="border border-slate-200 rounded-lg">
            <summary className="p-3 cursor-pointer font-medium hover:bg-slate-50">
              Como agendar consulta veterinária?
            </summary>
            <div className="p-3 pt-0 text-sm text-slate-600 border-t">
              <p>O atendimento veterinário está disponível na unidade Vila Independência. 
              Entre em contato pelo WhatsApp ou telefone da loja para agendar. 
              Lembre-se de levar a carteira de vacinação do seu pet.</p>
            </div>
          </details>
          
          <details className="border border-slate-200 rounded-lg">
            <summary className="p-3 cursor-pointer font-medium hover:bg-slate-50">
              Fazem análise de água de piscina?
            </summary>
            <div className="p-3 pt-0 text-sm text-slate-600 border-t">
              <p>Sim! Oferecemos análise gratuita da água da piscina em todas as nossas unidades. 
              Traga uma amostra da água em uma garrafa limpa e nossa equipe fará a análise 
              e orientará sobre os produtos necessários.</p>
            </div>
          </details>
          
          <details className="border border-slate-200 rounded-lg">
            <summary className="p-3 cursor-pointer font-medium hover:bg-slate-50">
              Quais formas de pagamento são aceitas?
            </summary>
            <div className="p-3 pt-0 text-sm text-slate-600 border-t">
              <p>Aceitamos dinheiro, cartão de débito e crédito em todas as nossas lojas. 
              Para maiores informações sobre parcelamento, consulte diretamente com a unidade.</p>
            </div>
          </details>
        </div>
      </div>

      {/* Call to Action */}
      <div className="card bg-slate-100 text-center">
        <h2 className="text-xl font-semibold mb-3">Ainda tem dúvidas?</h2>
        <p className="text-slate-600 mb-4">
          Entre em contato conosco pelo WhatsApp da unidade mais próxima. 
          Nossa equipe está sempre pronta para ajudar!
        </p>
        <div className="flex justify-center">
          <WhatsAppButton 
            phone={stores[0].whatsapp} 
            message="Olá! Tenho algumas dúvidas sobre os produtos/serviços da AgroMané."
            className="bg-teal-700 text-white"
          />
        </div>
      </div>
    </section>
  );
}