import { FinancialProjectionView } from "@/components/financial/FinancialProjectionView";

export const metadata = {
  title: "Finansal projeksiyon | Healphia",
  description:
    "36 aylık yatırım projeksiyonu, gelir–maliyet analizi ve K/Z grafikleri. Personel maliyeti hariç senaryo.",
};

export default function FinansalProjeksiyonPage() {
  return <FinancialProjectionView />;
}
