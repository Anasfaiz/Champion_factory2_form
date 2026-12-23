import { ChoiceGroup } from "@/components/ui/choice-group";
import { FormSection, marks } from "../components/form-section";
import { CricketIcon, FootballIcon } from "../components/sport-icons";
import { paymentMethods, sports } from "../options";
import { bindChoice, type SectionProps } from "./section-props";

const icons = { cricket: <CricketIcon />, football: <FootballIcon /> };
const sportChoices = sports.map((sport) => ({ ...sport, icon: icons[sport.value] }));

export const SportPaymentSection = ({ form }: SectionProps) => (
  <FormSection id="sport-payment" title="Sport and Payment" mark={marks.bat}>
    <ChoiceGroup label="Sport" required options={sportChoices} className="col-span-6" {...bindChoice(form, "sport")} />
    <ChoiceGroup label="Payment option" required options={paymentMethods} className="col-span-6" {...bindChoice(form, "paymentMethod")} />
  </FormSection>
);
