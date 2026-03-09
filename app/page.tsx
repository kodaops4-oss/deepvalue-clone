import Hero from "@/components/Hero";
import SectionContainer from "@/components/ui/SectionContainer";
import EconomicMoats from "@/components/sections/EconomicMoats";
import RiskAnalysis from "@/components/sections/RiskAnalysis";
import CompanyInfo from "@/components/sections/CompanyInfo";
import Dashboard from "@/components/sections/Dashboard";
import CompetitorComparison from "@/components/sections/CompetitorComparison";
import FinancialReports from "@/components/sections/FinancialReports";
import CustomersSuppliers from "@/components/sections/CustomersSuppliers";
import KeyProjects from "@/components/sections/KeyProjects";
import StockPerformance from "@/components/sections/StockPerformance";

export default function Home() {
  return (
    <>
      <Hero />

      <SectionContainer id="stock" title="ביצועי מניה" subtitle="מחיר המניה ונתוני מסחר">
        <StockPerformance />
      </SectionContainer>

      <SectionContainer id="moats" title="חפירים כלכליים" subtitle="ניתוח היתרונות התחרותיים של החברה">
        <EconomicMoats />
      </SectionContainer>

      <SectionContainer id="risks" title="ניתוח סיכונים" subtitle="הסיכונים המרכזיים שעלולים להשפיע על החברה">
        <RiskAnalysis />
      </SectionContainer>

      <SectionContainer id="company" title="מידע על החברה" subtitle="תיאור פעילות, אסטרטגיה ותחרות">
        <CompanyInfo />
      </SectionContainer>

      <SectionContainer id="dashboard" title="דשבורד פיננסי" subtitle="נתונים כספיים וגרפים אינטראקטיביים">
        <Dashboard />
      </SectionContainer>

      <SectionContainer id="competitors" title="השוואת מתחרים" subtitle="השוואה בין חברות מתחרות במגזר">
        <CompetitorComparison />
      </SectionContainer>

      <SectionContainer id="reports" title="דוחות כספיים" subtitle="ניתוח דוחות עם תובנות AI">
        <FinancialReports />
      </SectionContainer>

      <SectionContainer id="customers" title="לקוחות וספקים" subtitle="שותפים עסקיים מרכזיים">
        <CustomersSuppliers />
      </SectionContainer>

      <SectionContainer id="projects" title="פרויקטים מרכזיים" subtitle="פרויקטים בביצוע ובתכנון">
        <KeyProjects />
      </SectionContainer>
    </>
  );
}
