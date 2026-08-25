import { Download } from "lucide-react";
import { PageTitle } from "@/components/layout/PageTitle";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { invoiceStatusLabel, invoiceStatusTone } from "@/lib/labels";
import { invoices } from "@/lib/mock/validations";

export default function InvoicesPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        title="Factures"
        subtitle="Suivi de la facturation de vos études Vectorline."
      />

      <Card>
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="text-[12px] uppercase tracking-[0.06em] text-ink-500">
              <th className="py-4 pl-6 pr-4 font-medium">Facture</th>
              <th className="px-4 py-4 font-medium">Projet</th>
              <th className="px-4 py-4 font-medium">Émise le</th>
              <th className="px-4 py-4 font-medium">Échéance</th>
              <th className="px-4 py-4 font-medium">Montant TTC</th>
              <th className="px-4 py-4 font-medium">Statut</th>
              <th className="py-4 pl-4 pr-6" />
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr
                key={invoice.id}
                className="border-t border-line transition-colors hover:bg-surface-muted"
              >
                <td className="py-4 pl-6 pr-4 text-[13px] font-medium text-ink-900">
                  {invoice.number}
                </td>
                <td className="px-4 py-4 text-[13px] text-ink-700">
                  {invoice.projectReference}
                </td>
                <td className="px-4 py-4 text-[13px] text-ink-500">
                  {invoice.issuedAt}
                </td>
                <td className="px-4 py-4 text-[13px] text-ink-500">
                  {invoice.dueAt}
                </td>
                <td className="px-4 py-4 text-[13px] font-medium tabular-nums text-ink-900">
                  {invoice.amount}
                </td>
                <td className="px-4 py-4">
                  <StatusBadge
                    label={invoiceStatusLabel[invoice.status]}
                    tone={invoiceStatusTone[invoice.status]}
                  />
                </td>
                <td className="py-4 pl-4 pr-6 text-right">
                  <button
                    type="button"
                    aria-label={`Télécharger ${invoice.number}`}
                    className="rounded-control p-2 text-ink-500 transition-colors hover:bg-surface-sunken hover:text-ink-900"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="h-2" />
      </Card>
    </div>
  );
}
