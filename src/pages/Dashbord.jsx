import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, ClipboardCheck, LogOut,
  Bell, CalendarDays, ChevronDown, ChevronRight,
  Check, X, Clock, BarChart3, Zap, UserPlus,
  Calendar, Menu, GraduationCap, Activity, Settings
} from "lucide-react";

// SECTION: ADMIN INFO & PROFILE
let adminInfo = {
  image: "/admin.png",
  fallbackLetter: "A",
  name: "Adil Khan",
  role: "Administrator"
};

// SECTION: WELCOME BOX DATA
let welcomeInfo = {
  title: "Welcome Back, Admin! 👋",
  subtitle: "Here's your attendance overview for today",
  datePath: "/attendance"
};

// SECTION: STATS CARDS DATA
let studentsData = [
  { id: 1, name: "Ali Raza", class: "10th A", roll: "101", status: "Present" },
  { id: 2, name: "Usman Tariq", class: "10th A", roll: "102", status: "Absent" },
  { id: 3, name: "Ahmed Khan", class: "10th B", roll: "103", status: "Present" },
  { id: 4, name: "Hassan Ali", class: "10th B", roll: "104", status: "Present" }
];

let totalStudentsCard = {
  title: "Total Students",
  number: studentsData.length + 448,
  icon: Users,
  color: "bg-red-600",
  path: "/students"
};

let presentStudentsCard = {
  title: "Present",
  number: studentsData.filter(s => s.status === "Present").length + 372,
  icon: Check,
  color: "bg-green-600",
  path: "/attendance"
};

let absentStudentsCard = {
  title: "Absent",
  number: studentsData.filter(s => s.status === "Absent").length + 75,
  icon: X,
  color: "bg-red-600",
  path: "/attendance"
};

let onLeaveCard = {
  title: "On Leave",
  number: 59,
  icon: CalendarDays,
  color: "bg-yellow-500",
  path: "/attendance"
};

let statsCards = [
  totalStudentsCard,
  presentStudentsCard,
  absentStudentsCard,
  onLeaveCard
];

let menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Students", icon: Users, path: "/students" },
  { name: "Attendance", icon: ClipboardCheck, path: "/attendance" }
];

// SECTION: ATTENDANCE OVERVIEW CHART DATA
let chartPeriods = {
  "This Week": [
    { day: "Mon", height: "h-[55%]" },
    { day: "Tue", height: "h-[72%]" },
    { day: "Wed", height: "h-[55%]" },
    { day: "Thu", height: "h-[73%]" },
    { day: "Fri", height: "h-[85%]" },
    { day: "Sat", height: "h-[95%]" },
    { day: "Sun", height: "h-[65%]" }
  ],
  "This Month": [
    { day: "Week 1", height: "h-[60%]" },
    { day: "Week 2", height: "h-[75%]" },
    { day: "Week 3", height: "h-[85%]" },
    { day: "Week 4", height: "h-[95%]" }
  ],
  "This Year": [
    { day: "Jan", height: "h-[55%]" },
    { day: "Feb", height: "h-[65%]" },
    { day: "Mar", height: "h-[75%]" },
    { day: "Apr", height: "h-[60%]" },
    { day: "May", height: "h-[85%]" },
    { day: "Jun", height: "h-[95%]" }
  ]
};

let quickActionsList = [
  { name: "Add Student", icon: UserPlus, path: "/students" },
  { name: "Take Attendance", icon: Check, path: "/attendance" },
  { name: "View Reports", icon: BarChart3, path: "/reports" },
  { name: "Calendar", icon: Calendar, path: "/attendance" }
];

let recentActivitiesList = [
  { text: "Attendance marked for Class 10th A", time: "2 min ago", color: "bg-green-500" },
  { text: "New student added: Ali Raza", time: "5 min ago", color: "bg-blue-500" },
  { text: "Leave updated for Usman Tariq", time: "10 min ago", color: "bg-yellow-500" },
  { text: "Report generated successfully", time: "15 min ago", color: "bg-red-500" }
];

// SECTION: ADMIN INFO & PROFILE
let AdminProfileBox = ({ adminImgError, setAdminImgError }) => (
  <div className="flex items-center gap-3 border-l border-gray-700 pl-4">
    {!adminImgError ? (
      <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center border-2 border-red-500 bg-black shrink-0">
        <img
          src={adminInfo.image}
          alt={adminInfo.name}
          onError={() => setAdminImgError(true)}
          className="w-full h-full object-cover object-[50%_20%] scale-115 contrast-110 brightness-105"
        />
      </div>
    ) : (
      <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center font-bold text-xl shrink-0">
        {adminInfo.fallbackLetter}
      </div>
    )}
    <div className="hidden sm:block">
      <p className="font-semibold">{adminInfo.name}</p>
      <p className="text-xs text-gray-500">{adminInfo.role}</p>
    </div>
    <ChevronDown size={18} />
  </div>
);

// SECTION: WELCOME BOX
let WelcomeBox = ({ navigate }) => (
  <div className="flex flex-wrap items-center justify-between gap-5">
    <div>
      <h1 className="text-2xl md:text-3xl font-bold">
        {welcomeInfo.title}
      </h1>
      <p className="text-gray-400 mt-2">
        {welcomeInfo.subtitle}
      </p>
    </div>

    <button
      type="button"
      onClick={() => navigate(welcomeInfo.datePath)}
      className="flex items-center gap-3 bg-[#11131b] border border-red-900/50 rounded-xl p-4 hover:border-red-500 cursor-pointer"
    >
      <CalendarDays size={28} className="text-red-500" />
      <div className="text-left">
        <p className="text-xs text-gray-400">Today:</p>
        <p className="font-semibold">
          {new Date().toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric"
          })}
        </p>
      </div>
      <ChevronDown size={18} />
    </button>
  </div>
);

// SECTION: STATS CARDS
let StatsBox = ({ navigate }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
    {statsCards.map(item => {
      let Icon = item.icon;

      return (
        <button
          type="button"
          key={item.title}
          onClick={() => navigate(item.path)}
          className="text-left bg-[#111218] border border-gray-800 hover:border-red-600 rounded-2xl p-5 flex items-center gap-4 transition cursor-pointer"
        >
          <div className={`${item.color} w-14 h-14 rounded-full flex items-center justify-center shrink-0`}>
            <Icon size={29} />
          </div>
          <div>
            <h2 className="text-3xl font-bold">{item.number}</h2>
            <p className="text-gray-300 text-sm">{item.title}</p>
          </div>
          <ChevronRight className="ml-auto text-gray-500" />
        </button>
      );
    })}
  </div>
);

// SECTION: ATTENDANCE OVERVIEW CHART
let AttendanceOverviewBox = ({ period, setPeriod }) => (
  <div className="2xl:col-span-2 bg-[#111218] border border-gray-800 rounded-2xl p-5">
    {/* Attendance Overview Heading & Period Buttons */}
    <div className="flex flex-wrap justify-between items-center gap-3 mb-8">
      <h2 className="text-xl font-bold flex items-center gap-3">
        <BarChart3 className="text-red-500" size={27} />
        Attendance Overview
      </h2>

      <div className="flex gap-2 text-xs">
        {Object.keys(chartPeriods).map(item => (
          <button
            type="button"
            key={item}
            onClick={() => setPeriod(item)}
            className={`px-3 py-2 rounded-lg cursor-pointer ${
              period === item
                ? "bg-red-600 text-white"
                : "bg-[#20212a] text-gray-400"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>

    {/* Attendance Overview Bars & Bottom Line */}
    <div className="h-64 flex items-end justify-around gap-3 border-b border-gray-700">
      {chartPeriods[period].map(item => (
        <div
          key={item.day}
          className="h-full flex-1 flex flex-col justify-end items-center gap-2"
        >
          <div className={`w-3/5 max-w-12 rounded-t-lg bg-linear-to-t from-red-950 to-red-500 hover:from-red-600 transition ${item.height}`} />
          <span className="text-xs text-gray-300">{item.day}</span>
        </div>
      ))}
    </div>
  </div>
);

let Dashbord = () => {
  let navigate = useNavigate();
  let [open, setOpen] = useState(true);
  let [period, setPeriod] = useState("This Week");
  let [adminOpen, setAdminOpen] = useState(false);
  let [showNotifications, setShowNotifications] = useState(false);
  let [adminImgError, setAdminImgError] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#050914] text-white">
      {/* SECTION: SIDEBAR */}
      <aside className={`${open ? "w-64" : "w-20"} shrink-0 bg-[#080a10] border-r border-red-900/50 flex flex-col transition-all duration-300`}>
        <div>
          <div className="h-24 flex items-center justify-center gap-3 border-b border-red-900/40">
            <GraduationCap size={45} className="text-red-600 shrink-0" />
            {open && (
              <h2 className="text-xl font-bold leading-6">
                Student<br />Attendance
              </h2>
            )}
          </div>

          <div className="p-3 space-y-4 mt-4">
            {menuItems.map(item => {
              let Icon = item.icon;
              let isActive = item.name === "Dashboard";

              return (
                <button
                  type="button"
                  key={item.name}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl transition cursor-pointer ${
                    isActive
                      ? "bg-red-600 shadow-[0_0_20px_rgba(255,0,35,0.4)]"
                      : "text-gray-400 hover:bg-red-950/40 hover:text-red-500"
                  }`}
                >
                  <Icon size={25} className="shrink-0" />
                  {open && <span className="font-semibold">{item.name}</span>}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setAdminOpen(!adminOpen)}
              className="w-full flex items-center gap-4 p-4 text-gray-400 hover:text-red-500 rounded-xl cursor-pointer"
            >
              <Settings size={25} />
              {open && <span className="font-semibold">Administration</span>}
              {open && <ChevronDown size={17} className={`ml-auto transition-transform ${adminOpen ? "rotate-180" : ""}`} />}
            </button>

            {adminOpen && open && (
              <div className="ml-10 space-y-2">
                {["User Management", "Classes", "Settings"].map(item => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => navigate("/reports")}
                    className="block w-full text-left text-sm py-2 px-3 rounded-lg transition cursor-pointer text-gray-400 hover:text-red-500"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-auto p-3 mb-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full flex items-center gap-4 p-4 text-gray-400 hover:text-red-500 cursor-pointer"
          >
            <LogOut size={25} />
            {open && "Logout"}
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        {/* SECTION: NAVBAR & NOTIFICATIONS */}
        <header className="h-20 bg-[#090b12] border-b border-red-900/50 flex items-center justify-between px-5 md:px-8 shadow-lg">
          <button type="button" onClick={() => setOpen(!open)} className="cursor-pointer">
            <Menu size={27} className="text-gray-300 hover:text-red-500" />
          </button>

          <div className="flex items-center gap-5">
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative cursor-pointer"
              >
                <Bell size={24} />
                <span className="absolute -top-2 -right-2 bg-red-600 text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  2
                </span>
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-10 w-64 bg-[#151720] border border-red-900 rounded-xl p-4 z-30 shadow-xl">
                  <h3 className="font-bold mb-3">Notifications</h3>
                  <p className="text-sm text-gray-400 py-2">Attendance updated.</p>
                  <p className="text-sm text-gray-400 py-2">New student added.</p>
                </div>
              )}
            </div>

            <AdminProfileBox
              adminImgError={adminImgError}
              setAdminImgError={setAdminImgError}
            />
          </div>
        </header>

        <div className="p-5 md:p-8 space-y-6">
          <WelcomeBox navigate={navigate} />
          <StatsBox navigate={navigate} />

          <div className="grid grid-cols-1 2xl:grid-cols-3 gap-5">
            <AttendanceOverviewBox period={period} setPeriod={setPeriod} />

            {/* SECTION: CLASS-WISE ATTENDANCE */}
            <div className="bg-[#111218] border border-gray-800 rounded-2xl p-5">
              <h2 className="text-xl font-bold flex items-center gap-3 mb-8">
                <Activity size={26} className="text-red-500" />
                Class-wise Attendance
              </h2>

              <div className="flex flex-wrap justify-around items-center gap-5">
                <div className="w-44 h-44 rounded-full bg-[conic-gradient(#ef102d_0%_87%,#303038_87%_100%)] flex items-center justify-center">
                  <div className="w-32 h-32 bg-[#111218] rounded-full flex flex-col items-center justify-center">
                    <h2 className="text-4xl font-bold">87%</h2>
                    <p className="text-xs text-gray-400 text-center">
                      Overall<br />Attendance
                    </p>
                  </div>
                </div>

                <div className="space-y-5 text-sm">
                  <p>🔴 Present <b>375</b></p>
                  <p>⚫ Absent <b>77</b></p>
                  <p>🟡 Leave <b>59</b></p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 2xl:grid-cols-5 gap-5">
            {/* SECTION: QUICK ACTIONS */}
            <div className="2xl:col-span-3 bg-[#111218] border border-gray-800 rounded-2xl p-5">
              <h2 className="text-xl font-bold flex items-center gap-3 mb-6">
                <Zap size={25} className="text-red-500" />
                Quick Actions
              </h2>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {quickActionsList.map((item, index) => {
                  let Icon = item.icon;

                  return (
                    <button
                      type="button"
                      key={item.name}
                      onClick={() => navigate(item.path)}
                      className={`min-h-28 rounded-xl border flex flex-col items-center justify-center gap-3 transition cursor-pointer ${
                        index === 0
                          ? "bg-red-600 border-red-500"
                          : "bg-[#191a22] border-gray-700 hover:border-red-500"
                      }`}
                    >
                      <Icon size={32} className={index === 1 ? "text-green-500" : "text-red-400"} />
                      <span className="text-sm font-semibold text-center">{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* SECTION: RECENT ACTIVITY */}
            <div className="2xl:col-span-2 bg-[#111218] border border-red-900/40 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center gap-3">
                  <Clock size={25} className="text-red-500" />
                  Recent Activity
                </h2>
                <button
                  type="button"
                  onClick={() => navigate("/reports")}
                  className="text-sm text-gray-400 hover:text-red-500 cursor-pointer"
                >
                  View All →
                </button>
              </div>

              <div className="space-y-5">
                {recentActivitiesList.slice(0, 3).map((item, i) => (
                  <div key={i} className="flex items-start gap-3 border-b border-gray-800 pb-4 last:border-0">
                    <span className={`w-3 h-3 rounded-full mt-1 ${item.color}`} />
                    <p className="text-sm flex-1 text-gray-300">{item.text}</p>
                    <span className="text-xs text-gray-500 whitespace-nowrap">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashbord;