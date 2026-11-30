import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  LogOut,
  Bell,
  ChevronDown,
  Menu,
  GraduationCap,
  Settings,
  Search,
  Check,
  X,
  Clock,
  Save,
  CalendarDays,
  CheckCheck
} from "lucide-react";

let Attendance = () => {
  let navigate = useNavigate();
  let [open, setOpen] = useState(true);
  let [adminOpen, setAdminOpen] = useState(false);
  let [showNotifications, setShowNotifications] = useState(false);
  let [adminImgError, setAdminImgError] = useState(false);
  let [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  let [selectedClass, setSelectedClass] = useState("All");
  let [searchTerm, setSearchTerm] = useState("");
  let [savedMessage, setSavedMessage] = useState("");

  let [records, setRecords] = useState([
    { id: 1, roll: "01", name: "Adil Khan", class: "10th A", status: "Present" },
    { id: 2, roll: "02", name: "Naveed Khan", class: "10th A", status: "Absent" },
    { id: 3, roll: "03", name: "Alyan Khan", class: "10th B", status: "Present" },
    { id: 4, roll: "04", name: "Azan Ali", class: "10th B", status: "Present" },
    { id: 5, roll: "05", name: "Talha Khan", class: "9th A", status: "Leave" },
    { id: 6, roll: "06", name: "Fawad Khan", class: "9th A", status: "Present" }
  ]);

  let menu = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Students", path: "/students", icon: Users },
    { name: "Attendance", path: "/attendance", icon: ClipboardCheck }
  ];

  let classesList = ["All", "10th A", "10th B", "9th A"];

  let updateStatus = (id, status) => {
    setSavedMessage("");
    setRecords(prev =>
      prev.map(item => (item.id === id ? { ...item, status } : item))
    );
  };

  let markAllPresent = () => {
    setSavedMessage("");
    setRecords(prev =>
      prev.map(item => {
        let inClass = selectedClass === "All" || item.class === selectedClass;
        return inClass ? { ...item, status: "Present" } : item;
      })
    );
  };

  let saveAttendance = () => {
    setSavedMessage(`Attendance saved for ${selectedDate}`);
  };

  let filteredRecords = records.filter(item => {
    let matchesClass = selectedClass === "All" || item.class === selectedClass;
    let q = searchTerm.toLowerCase();
    let matchesSearch =
      item.name.toLowerCase().includes(q) ||
      item.roll.toLowerCase().includes(q) ||
      item.class.toLowerCase().includes(q);
    return matchesClass && matchesSearch;
  });

  let presentCount = records.filter(r => r.status === "Present").length;
  let absentCount = records.filter(r => r.status === "Absent").length;
  let leaveCount = records.filter(r => r.status === "Leave").length;

  return (
    <div className="min-h-screen flex bg-[#050914] text-white">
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
            {menu.map(item => {
              let Icon = item.icon;
              let isActive = item.name === "Attendance";

              return (
                <button
                  type="button"
                  key={item.name}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl transition cursor-pointer ${
                    isActive
                      ? "bg-red-600 shadow-[0_0_20px_rgba(255,0,35,0.4)] text-white"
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
                {["User Management", "Classes", "Settings"].map(subItem => (
                  <button
                    type="button"
                    key={subItem}
                    onClick={() => navigate("/reports")}
                    className="block w-full text-left text-sm py-2 px-3 rounded-lg transition cursor-pointer text-gray-400 hover:text-red-500"
                  >
                    {subItem}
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
                  <p className="text-sm text-gray-400 py-2">Attendance sheet ready.</p>
                  <p className="text-sm text-gray-400 py-2">Class 10th A updated.</p>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 border-l border-gray-700 pl-4">
              {!adminImgError ? (
                <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center border-2 border-red-500 bg-black shrink-0">
                  <img
                    src="/admin.webp"
                    alt="Admin"
                    onError={() => setAdminImgError(true)}
                    className="w-full h-full object-cover object-[50%_42%] scale-125 contrast-115 brightness-105"
                  />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center font-bold text-xl shrink-0">
                  A
                </div>
              )}
              <div className="hidden sm:block">
                <p className="font-semibold">Admin</p>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>
              <ChevronDown size={18} />
            </div>
          </div>
        </header>

        <div className="p-5 md:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">Take Attendance</h1>
              <p className="text-gray-400 mt-1">Mark daily attendance by date and class</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="px-4 py-3 rounded-xl bg-[#11131b] border border-gray-700 hover:border-red-500 text-sm font-semibold transition cursor-pointer"
              >
                Back to Dashboard
              </button>
              <button
                type="button"
                onClick={markAllPresent}
                className="px-4 py-3 rounded-xl bg-[#191a22] border border-emerald-500/40 hover:bg-emerald-600 text-emerald-300 hover:text-white text-sm font-semibold flex items-center gap-2 transition cursor-pointer"
              >
                <CheckCheck size={18} />
                Mark All Present
              </button>
              <button
                type="button"
                onClick={saveAttendance}
                className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 shadow-[0_0_20px_rgba(255,0,35,0.35)] text-sm font-semibold flex items-center gap-2 transition cursor-pointer"
              >
                <Save size={18} />
                Save Attendance
              </button>
            </div>
          </div>

          {savedMessage && (
            <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/40 px-4 py-3 text-sm text-emerald-300 font-medium">
              {savedMessage}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#111218] border border-emerald-500/40 rounded-2xl p-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Present</p>
                <p className="text-3xl font-bold text-emerald-400 mt-1">{presentCount}</p>
              </div>
              <div className="w-11 h-11 rounded-full bg-emerald-600/20 text-emerald-400 flex items-center justify-center">
                <Check size={22} />
              </div>
            </div>

            <div className="bg-[#111218] border border-rose-500/40 rounded-2xl p-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Absent</p>
                <p className="text-3xl font-bold text-rose-400 mt-1">{absentCount}</p>
              </div>
              <div className="w-11 h-11 rounded-full bg-rose-600/20 text-rose-400 flex items-center justify-center">
                <X size={22} />
              </div>
            </div>

            <div className="bg-[#111218] border border-amber-500/40 rounded-2xl p-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">On Leave</p>
                <p className="text-3xl font-bold text-amber-400 mt-1">{leaveCount}</p>
              </div>
              <div className="w-11 h-11 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Clock size={22} />
              </div>
            </div>
          </div>

          <div className="bg-[#111218] border border-gray-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 flex-1 min-w-60">
              <div className="flex items-center gap-2 bg-[#090b12] border border-gray-700 focus-within:border-red-500 rounded-xl px-3.5 py-2.5">
                <CalendarDays size={18} className="text-red-500" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={e => setSelectedDate(e.target.value)}
                  className="bg-transparent outline-none text-sm text-white"
                />
              </div>

              <div className="flex items-center gap-2.5 bg-[#090b12] border border-gray-700 focus-within:border-red-500 rounded-xl px-4 py-2.5 flex-1 min-w-52">
                <Search size={18} className="text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  placeholder="Search student or roll no..."
                  className="bg-transparent outline-none text-sm w-full text-white"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {classesList.map(cls => (
                <button
                  type="button"
                  key={cls}
                  onClick={() => setSelectedClass(cls)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    selectedClass === cls
                      ? "bg-red-600 text-white shadow-md shadow-red-600/30"
                      : "bg-[#191a22] text-gray-300 hover:text-white border border-gray-800"
                  }`}
                >
                  {cls}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#111218] border border-gray-800 rounded-2xl overflow-x-auto shadow-xl">
            <table className="w-full text-left min-w-160">
              <thead className="bg-[#191a22] text-gray-300 text-xs uppercase tracking-wider">
                <tr>
                  <th className="p-4">Roll No.</th>
                  <th className="p-4">Student Name</th>
                  <th className="p-4">Class</th>
                  <th className="p-4">Current Status</th>
                  <th className="p-4 text-right">Mark Attendance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 text-sm">
                {filteredRecords.length > 0 ? (
                  filteredRecords.map(student => (
                    <tr key={student.id} className="hover:bg-white/2 transition">
                      <td className="p-4 font-mono text-gray-300">{student.roll}</td>
                      <td className="p-4 font-semibold text-white">{student.name}</td>
                      <td className="p-4 text-gray-300">{student.class}</td>
                      <td className="p-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                            student.status === "Present"
                              ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                              : student.status === "Absent"
                              ? "bg-rose-500/15 text-rose-400 border border-rose-500/30"
                              : "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                          }`}
                        >
                          {student.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => updateStatus(student.id, "Present")}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                              student.status === "Present"
                                ? "bg-emerald-600 text-white shadow shadow-emerald-600/30"
                                : "bg-[#191a22] text-gray-300 hover:text-white"
                            }`}
                          >
                            Present
                          </button>
                          <button
                            type="button"
                            onClick={() => updateStatus(student.id, "Absent")}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                              student.status === "Absent"
                                ? "bg-rose-600 text-white shadow shadow-rose-600/30"
                                : "bg-[#191a22] text-gray-300 hover:text-white"
                            }`}
                          >
                            Absent
                          </button>
                          <button
                            type="button"
                            onClick={() => updateStatus(student.id, "Leave")}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                              student.status === "Leave"
                                ? "bg-amber-500 text-black shadow shadow-amber-500/30"
                                : "bg-[#191a22] text-gray-300 hover:text-white"
                            }`}
                          >
                            Leave
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-400">
                      No matching student found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Attendance;