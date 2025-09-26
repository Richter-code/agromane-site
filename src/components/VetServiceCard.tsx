import { VetService } from "../data/vet-services";
import { formatPrice } from "../lib/utils";

export default function VetServiceCard({ service }: { service: VetService }) {
  const categoryIcons: Record<string, string> = {
    consulta: "🩺",
    vacina: "💉",
    procedimento: "⚕️",
    emergencia: "🚨"
  };

  const categoryColors: Record<string, string> = {
    consulta: "bg-blue-50 text-blue-800",
    vacina: "bg-green-50 text-green-800",
    procedimento: "bg-purple-50 text-purple-800",
    emergencia: "bg-red-50 text-red-800"
  };

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">{categoryIcons[service.category]}</span>
          <span className={`badge ${categoryColors[service.category]}`}>
            {service.category.charAt(0).toUpperCase() + service.category.slice(1)}
          </span>
        </div>
        <div className="text-right">
          <div className="price-highlight">{formatPrice(service.price)}</div>
          <div className="text-xs text-slate-500">{service.duration}</div>
        </div>
      </div>
      
      <h3 className="text-lg font-semibold mb-2">{service.name}</h3>
      <p className="text-sm text-slate-600 mb-3">{service.description}</p>
      
      {!service.available && (
        <div className="text-xs text-red-500 font-medium">Serviço temporariamente indisponível</div>
      )}
    </div>
  );
}