import { ValidationsView } from "@/app/validations/ValidationsView";
import { validations } from "@/lib/mock/validations";

export default function ValidationsPage() {
  return <ValidationsView validations={validations} />;
}
