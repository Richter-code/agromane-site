import Link from "next/link";
import { vetSchedule, getServicesByCategory } from "../../data/vet-services";
import VetServiceCard from "../../components/VetServiceCard";

export const metadata = { 
  title: "Serviços Veterinários | AgroMané",
  description: "Consultas veterinárias, vacinas, procedimentos e atendimento de emergência na unidade Vila Independência em Piracicaba."
};

export default function VeterinarioPage() {
  const consultas = getServicesByCategory("consulta");
  const vacinas = getServicesByCategory("vacina");
  const procedimentos = getServicesByCategory("procedimento");
  const emergencias = getServicesByCategory("emergencia");

  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Serviços Veterinários</h1>
        <p className="text-slate-600">
          Atendimento veterinário completo na unidade <strong>Vila Independência</strong>. 
          Agende pelo WhatsApp ou telefone.
        </p>
      </div>

      {/* Informações de horário */}
      <div className="card bg-teal-50 border-teal-200">
        <div className="flex items-start gap-3">
          <div className="text-2xl">🕐</div>
          <div>
            <h3 className="font-semibold text-teal-900">Horários de Atendimento</h3>
            <div className="mt-2 space-y-1 text-sm text-teal-800">
              <p><strong>{vetSchedule.days}:</strong> {vetSchedule.hours}</p>
              <p><strong>{vetSchedule.saturday}</strong></p>
            </div>
            <div className="mt-3 space-y-1 text-xs text-teal-700">
              {vetSchedule.notes.map((note, index) => (
                <p key={index}>• {note}</p>
              ))}
            </div>
            <div className="mt-4 flex gap-3">
              <Link className="btn bg-teal-700 text-white" href="/lojas/vila-independencia">
                Ver Unidade Vila Independência
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Consultas */}
      {consultas.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            🩺 Consultas Veterinárias
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {consultas.map(service => (
              <VetServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      )}

      {/* Vacinas */}
      {vacinas.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            💉 Vacinação
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {vacinas.map(service => (
              <VetServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      )}

      {/* Procedimentos */}
      {procedimentos.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            ⚕️ Procedimentos
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {procedimentos.map(service => (
              <VetServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      )}

      {/* Emergências */}
      {emergencias.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            🚨 Atendimento de Emergência
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {emergencias.map(service => (
              <VetServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      )}

      {/* Informações importantes */}
      <div className="space-y-4">
        <div className="card bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3">
            <div className="text-xl">📋</div>
            <div>
              <h3 className="font-semibold text-blue-900">Como Agendar</h3>
              <div className="mt-2 space-y-1 text-sm text-blue-800">
                <p>• Entre em contato pelo WhatsApp ou telefone da unidade Vila Independência</p>
                <p>• Informe o tipo de serviço desejado e o porte do animal</p>
                <p>• Traga a carteira de vacinação (se houver) no dia do atendimento</p>
                <p>• Chegue com 10 minutos de antecedência</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-amber-50 border-amber-200">
          <div className="flex items-start gap-3">
            <div className="text-xl">⚠️</div>
            <div>
              <h3 className="font-semibold text-amber-900">Importante</h3>
              <div className="mt-2 space-y-1 text-sm text-amber-800">
                <p>• Os preços podem sofrer alterações sem aviso prévio</p>
                <p>• Para emergências fora do horário comercial, procure um hospital veterinário 24h</p>
                <p>• Animais agressivos devem usar focinheira durante o atendimento</p>
                <p>• Mantenha a caderneta de vacinação sempre atualizada</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="card bg-teal-100 text-center">
        <h2 className="text-xl font-semibold mb-3 text-teal-900">Agende Agora Mesmo</h2>
        <p className="text-teal-800 mb-4">
          Entre em contato com nossa unidade Vila Independência para agendar o atendimento do seu pet.
        </p>
        <Link className="btn bg-teal-700 text-white" href="/lojas/vila-independencia">
          Contato Vila Independência
        </Link>
      </div>
    </section>
  );
}