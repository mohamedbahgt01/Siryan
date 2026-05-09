import React from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MdPeople,
  MdAssessment,
  MdLocalHospital,
  MdChevronRight,
  MdOutlineScience,
  MdWarning,
} from "react-icons/md";

// Local Components
const StatCard = ({
  title,
  value,
  icon: Icon,
  trend,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
  trend?: string;
}) => (
  <Card className="hover:shadow-md transition-shadow">
    <CardContent className="p-10 flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-[#5f6f72]">{title}</p>
        <h3 className="text-3xl font-bold text-[var(--accent)] mt-2">{value}</h3>
        {trend && (
          <p className="text-xs text-[var(--accent)] mt-1 font-medium">{trend}</p>
        )}
      </div>
      <div className="bg-[var(--accent)]/10 p-4 rounded-2xl text-[var(--accent)]">
        <Icon size={28} />
      </div>
    </CardContent>
  </Card>
);

const ScheduleItem = ({
  time,
  patient,
  reason,
  type,
}: {
  time: string;
  patient: string;
  reason: string;
  type: "Telehealth" | "In-Person";
}) => (
  <div className="flex items-start gap-4 p-4 border border-[#bdc9c8]/30 rounded-xl bg-white/40 hover:bg-white/60 transition-colors">
    <div className="min-w-[80px]">
      <p className="font-semibold text-[#181c1c] text-sm">{time}</p>
    </div>
    <div className="flex-1">
      <h4 className="font-semibold text-[var(--accent)]">{patient}</h4>
      <p className="text-sm text-[#5f6f72]">{reason}</p>
    </div>
    <Badge
      variant={type === "Telehealth" ? "secondary" : "outline"}
      className="shrink-0"
    >
      {type}
    </Badge>
  </div>
);

const AlertItem = ({
  title,
  patient,
  urgent,
}: {
  title: string;
  patient: string;
  urgent: boolean;
}) => (
  <div className="flex items-center justify-between p-4 border border-[#bdc9c8]/30 rounded-xl bg-white/40">
    <div className="flex items-start gap-3">
      <div
        className={`p-2 rounded-full mt-1 ${urgent ? "bg-[#ffdad6] text-[#ba1a1a]" : "bg-[var(--accent)]/10 text-[var(--accent)]"}`}
      >
        {urgent ? <MdWarning size={16} /> : <MdOutlineScience size={16} />}
      </div>
      <div>
        <h4
          className={`font-semibold ${urgent ? "text-[#ba1a1a]" : "text-[#181c1c]"}`}
        >
          {title}
        </h4>
        <p className="text-sm text-[#5f6f72]">
          Patient: <span className="font-medium text-[#181c1c]">{patient}</span>
        </p>
      </div>
    </div>
    {urgent && (
      <Button variant="destructive" className="text-xs py-1.5 px-3 h-auto">
        Review Results
      </Button>
    )}
  </div>
);

export default function DoctorDashboardDetailed() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#f6faf9] font-sans text-[#181c1c]">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col h-screen overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-[var(--accent)]">
                  Good Morning, Dr. Richardson
                </h2>
                <p className="text-[#5f6f72]">
                  Here&apos;s your overview for today.
                </p>
              </div>
              <Button>Start Telehealth Session</Button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                title="Total Patients"
                value="24"
                icon={MdPeople}
                trend="+2 from yesterday"
              />
              <StatCard title="Pending Reports" value="7" icon={MdAssessment} />
              <StatCard
                title="Upcoming Surgeries"
                value="2"
                icon={MdLocalHospital}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Schedule */}
              <div className="lg:col-span-2 space-y-8">
                <Card className="h-full">
                  <CardHeader className="flex flex-row items-center justify-between pb-2 border-b border-[#bdc9c8]/30">
                    <CardTitle className="text-lg text-[var(--accent)]">
                      Today&apos;s Schedule
                    </CardTitle>
                    <button className="text-sm font-medium text-[var(--accent)] flex items-center hover:underline">
                      View Full Calendar <MdChevronRight size={16} />
                    </button>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <ScheduleItem
                      time="09:00 AM"
                      patient="Sarah Jenkins"
                      reason="Post-op follow up"
                      type="Telehealth"
                    />
                    <ScheduleItem
                      time="10:30 AM"
                      patient="Marcus Reed"
                      reason="Routine Echo"
                      type="In-Person"
                    />
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Alerts & Notes */}
              <div className="space-y-8">
                <Card>
                  <CardHeader className="pb-2 border-b border-[#bdc9c8]/30">
                    <CardTitle className="text-lg text-[#ba1a1a] flex items-center gap-2">
                      Lab Alerts
                      <Badge variant="destructive" className="ml-auto">
                        2 New
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <AlertItem
                      title="Elevated Troponin"
                      patient="James Wilson"
                      urgent={true}
                    />
                    <AlertItem
                      title="Lipid Panel Ready"
                      patient="Emma Davis"
                      urgent={false}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2 border-b border-[#bdc9c8]/30">
                    <CardTitle className="text-lg text-[var(--accent)]">
                      Quick Notes
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <textarea
                      className="w-full h-32 p-3 bg-white/50 border border-[#bdc9c8]/50 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-[var(--accent)] text-sm placeholder:text-[#5f6f72]"
                      placeholder="Jot down quick reminders here..."
                    ></textarea>
                    <div className="mt-4 flex justify-end">
                      <Button>Save Note</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
