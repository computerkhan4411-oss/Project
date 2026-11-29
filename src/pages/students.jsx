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
  UserPlus,
  Trash2,
  Edit3,
  X,
  Check
} from "lucide-react";

let Students = () => {
  let navigate = useNavigate();
  let [open, setOpen] = useState(true);
  let [adminOpen, setAdminOpen] = useState(false);
  let [showNotifications, setShowNotifications] = useState(false);
  let [adminImgError, setAdminImgError] = useState(false);
  let [searchTerm, setSearchTerm] = useState("");
  let [selectedClass, setSelectedClass] = useState("All");
  let [showModal, setShowModal] = useState(false);
  let [editingId, setEditingId] = useState(null);

  let [studentsList, setStudentsList] = useState([
    { id: 1, roll: "101", name: "Ali Raza", class: "10th A", status: "Present" },
    { id: 2, roll: "102", name: "Usman Tariq", class: "10th A", status: "Absent" },
    { id: 3, roll: "103", name: "Ahmed Khan", class: "10th B", status: "Present" },
    { id: 4, roll: "104", name: "Hassan Ali", class: "10th B", status: "Present" },
    { id: 5, roll: "105", name: "Bilal Ahmed", class: "9th A", status: "Leave" },
    { id: 6, name: "Zainab Tariq", class: "9th A", status: "Present" }
  ]);

  let [rollNo, setRollNo] = useState("");
  let [fullName, setFullName] = useState("");
  let [studentClass, setStudentClass] = useState("10th A");
  let [studentStatus, setStudentStatus] = useState("Present");

  let menu = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Students", path: "/students", icon: Users },
    { name: "Attendance", path: "/attendance", icon: ClipboardCheck }
  ];

  let classesList = ["All", "10th A", "10th B", "9th A"];

  let openAddModal = () => {
    setEditingId(null);
    setRollNo("");
    setFullName("");
    setStudentClass("10th A");
    setStudentStatus("Present");
    setShowModal(true);
  };

  let openEditModal = (student) => {
    setEditingId(student.id);
    setRollNo(student.roll);
    setFullName(student.name);
    setStudentClass(student.class);
    setStudentStatus(student.status);
    setShowModal(true);
  };

  let handleSaveStudent = (e) => {
    e.preventDefault();
    if (!rollNo.trim() || !fullName.trim() || !studentClass.trim()) return;

    if (editingId !== null) {
      setStudentsList(prev =>
        prev.map(item =>
          item.id === editingId
            ? { ...item, roll: rollNo.trim(), name: fullName.trim(), class: studentClass.trim(), status: studentStatus }
            : item
        )
      );
    } else {
      setStudentsList(prev => [
        ...prev,
        {
          id: Date.now(),
          roll: rollNo.trim(),
          name: fullName.trim(),
          class: studentClass.trim(),
          status: studentStatus
        }
      ]);
    }

    setShowModal(false);
    setEditingId(null);
    setRollNo("");
    setFullName("");
  };

  let handleDelete = (id) => {
    setStudentsList(prev => prev.filter(item => item.id !== id));
  };

  let handleQuickStatus = (id, status) => {
    setStudentsList(prev =>
      prev.map(item => (item.id === id ? { ...item, status } : item))
    );
  };

  let filteredStudents = studentsList.filter(item => {
    let matchesClass = selectedClass === "All" || item.class === selectedClass;
    let q = searchTerm.toLowerCase();
    let matchesSearch =
      item.name.toLowerCase().includes(q) ||
      item.roll.toLowerCase().includes(q) ||
      item.class.toLowerCase().includes(q);
    return matchesClass && matchesSearch;
  });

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
              let isActive = item.name === "Students";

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
                  <p className="text-sm text-gray-400 py-2">Student records synced.</p>
                  <p className="text-sm text-gray-400 py-2">New student added.</p>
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
              <h1 className="text-2xl md:text-3xl font-bold">Students Directory</h1>
              <p className="text-gray-400 mt-1">Manage students, classes, and status</p>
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
                onClick={openAddModal}
                className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 shadow-[0_0_20px_rgba(255,0,35,0.35)] text-sm font-semibold flex items-center gap-2 transition cursor-pointer"
              >
                <UserPlus size={19} />
                Add Student
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#111218] border border-red-500/40 rounded-2xl p-5">
              <p className="text-xs text-gray-400">Filtered Students</p>
              <p className="text-3xl font-bold mt-1">{filteredStudents.length}</p>
            </div>
            <div className="bg-[#111218] border border-emerald-500/40 rounded-2xl p-5">
              <p className="text-xs text-gray-400">Present</p>
              <p className="text-3xl font-bold text-emerald-400 mt-1">
                {studentsList.filter(s => s.status === "Present").length}
              </p>
            </div>
            <div className="bg-[#111218] border border-rose-500/40 rounded-2xl p-5">
              <p className="text-xs text-gray-400">Absent / Leave</p>
              <p className="text-3xl font-bold text-rose-400 mt-1">
                {studentsList.filter(s => s.status !== "Present").length}
              </p>
            </div>
          </div>

          <div className="bg-[#111218] border border-gray-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 bg-[#090b12] border border-gray-700 focus-within:border-red-500 rounded-xl px-4 py-2.5 flex-1 min-w-60">
              <Search size={18} className="text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Search by name, roll no, or class..."
                className="bg-transparent outline-none text-sm w-full text-white"
              />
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
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 text-sm">
                {filteredStudents.length > 0 ? (
                  filteredStudents.map(student => (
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
                            onClick={() => handleQuickStatus(student.id, "Present")}
                            title="Mark Present"
                            className="p-2 rounded-lg bg-[#191a22] hover:bg-emerald-600 text-emerald-400 hover:text-white transition cursor-pointer"
                          >
                            <Check size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(student)}
                            title="Edit Student"
                            className="p-2 rounded-lg bg-[#191a22] hover:bg-red-600 text-gray-300 hover:text-white transition cursor-pointer"
                          >
                            <Edit3 size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(student.id)}
                            title="Delete Student"
                            className="p-2 rounded-lg bg-[#191a22] hover:bg-rose-600 text-rose-400 hover:text-white transition cursor-pointer"
                          >
                            <Trash2 size={16} />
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

      {showModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#111218] border border-red-900/60 rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-bold">
                {editingId !== null ? "Edit Student" : "Add New Student"}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveStudent} className="space-y-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1.5">Roll Number</label>
                <input
                  type="text"
                  required
                  value={rollNo}
                  onChange={e => setRollNo(e.target.value)}
                  placeholder="e.g. 107"
                  className="w-full bg-[#090b12] border border-gray-700 focus:border-red-500 rounded-xl px-4 py-3 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1.5">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="Enter student full name"
                  className="w-full bg-[#090b12] border border-gray-700 focus:border-red-500 rounded-xl px-4 py-3 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1.5">Class</label>
                <input
                  type="text"
                  required
                  value={studentClass}
                  onChange={e => setStudentClass(e.target.value)}
                  placeholder="e.g. 10th A"
                  className="w-full bg-[#090b12] border border-gray-700 focus:border-red-500 rounded-xl px-4 py-3 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1.5">Status</label>
                <select
                  value={studentStatus}
                  onChange={e => setStudentStatus(e.target.value)}
                  className="w-full bg-[#090b12] border border-gray-700 focus:border-red-500 rounded-xl px-4 py-3 text-sm outline-none"
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Leave">Leave</option>
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-xl bg-[#191a22] hover:bg-zinc-800 text-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-sm font-semibold cursor-pointer"
                >
                  {editingId !== null ? "Update" : "Save Student"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Students;