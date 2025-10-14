import { Button } from "@/components/ui/button";
import PageHeader from "@/components/shared/page-header";
import StatsCards from "@/components/dashboard/stats-cards";
import PackagesChart from "@/components/dashboard/packages-chart";
import FillRateChart from "@/components/dashboard/fill-rate-chart";
import RecentActivity from "@/components/dashboard/recent-activity";
import { DatePickerWithRange } from "@/components/dashboard/date-range-picker";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download } from "lucide-react";


export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Dashboard">
        <div className="flex items-center gap-2">
            <Select defaultValue="flmc">
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select a center" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="flmc">First Lithonia (FLMC)</SelectItem>
                    <SelectItem value="famc">First Austell (FAMC)</SelectItem>
                </SelectContent>
            </Select>
            <DatePickerWithRange />
            <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export CSV
            </Button>
        </div>
      </PageHeader>
      
      <StatsCards />
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <PackagesChart />
        </div>
        <div className="lg:col-span-3">
          <FillRateChart />
        </div>
      </div>

      <RecentActivity />
    </div>
  );
}
