import Link from "next/link";
import WhatsAppButton from "./WhatsAppButton";
import { Store } from "../data/stores";

export default function StoreCard({ s }: { s: Store }) {
  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-teal-100" />
        <div>
          <h3 className="text-lg font-semibold">{s.name}</h3>
          <p className="text-sm text-slate-600">{s.address} • {s.neighborhood} — {s.city}/{s.uf}</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {s.hasVet && <span className="badge">Orientação Veterinária</span>}
      </div>
      {s.hours && s.hours.length > 0 && (
        <div className="text-sm text-slate-600">
          <strong>Horário:</strong> {s.hours.join(", ")}
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <a href={s.mapsUrl} target="_blank" className="btn border border-slate-300">Abrir no Maps</a>
        {s.phone && <a className="btn border border-slate-300" href={`tel:${s.phone.replace(/\D/g,"")}`}>{s.phone}</a>}
        <WhatsAppButton phone={s.whatsapp} />
        <Link className="btn bg-slate-900 text-white" href={`/lojas/${s.slug}`}>Ver detalhes</Link>
      </div>
    </div>
  );
}