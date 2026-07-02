import React, { useState, useEffect } from 'react';
import { 
  User, 
  Shield, 
  Activity, 
  QrCode, 
  MapPin, 
  Calendar, 
  FileText, 
  Phone, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Search, 
  AlertCircle, 
  MessageSquare,
  Sparkles,
  Info,
  Maximize2,
  X,
  Volume2,
  VolumeX,
  PlusCircle,
  GraduationCap,
  Sun,
  Moon,
  Home
} from 'lucide-react';

// Web Audio API Sound Generator for Interactive Wow Factor
const playSound = (type, soundEnabled) => {
  if (!soundEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'beep') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(950, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } else if (type === 'sms') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      osc.start();
      
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(880, ctx.currentTime + 0.08); // A5
      gain2.gain.setValueAtTime(0.12, ctx.currentTime + 0.08);
      osc2.start();

      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.stop(ctx.currentTime + 0.25);
      osc2.stop(ctx.currentTime + 0.35);
    } else if (type === 'success') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.exponentialRampToValueAtTime(1046.50, ctx.currentTime + 0.15); // C6
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } else if (type === 'error') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(130, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(80, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    }
  } catch (e) {
    console.warn("Audio Context blocked or not supported: ", e);
  }
};

// Seed student profiles for testing
const studentSessions = [
  { name: "Philip", matricNo: "AUL/2024/0001", roomNo: "Hall 2, Room 104", parentPhone: "+234 812 345 6789" },
  { name: "Alex Johnson", matricNo: "H20/ENG/045", roomNo: "Hall 3, Room 204", parentPhone: "+234 812 345 7890" },
  { name: "Sarah Adebayo", matricNo: "H20/SCI/112", roomNo: "Hall 1, Room 102", parentPhone: "+234 901 234 5678" }
];

// Initial state with mock exeat records mapping to new lifecycle
const initialExeats = [
  {
    id: "EXT-8291",
    studentName: "Philip",
    matricNo: "AUL/2024/0001",
    roomNo: "Hall 2, Room 104",
    destination: "Lagos Island, Lagos",
    reason: "Severe dental checkup and brief family visit",
    departureDate: "2026-07-05",
    departureTime: "08:00",
    returnDate: "2026-07-08",
    returnTime: "18:00",
    parentPhone: "+234 812 345 6789",
    status: "Pending HOD",
    createdAt: "2026-07-01 09:30",
    rejectionComment: "",
    rejectedBy: "" // 'HOD' or 'Student Affairs'
  },
  {
    id: "EXT-4029",
    studentName: "Sarah Adebayo",
    matricNo: "H20/SCI/112",
    roomNo: "Hall 1, Room 102",
    destination: "Garki Area, Abuja",
    reason: "Sister's wedding ceremony and family gathering",
    departureDate: "2026-07-04",
    departureTime: "09:00",
    returnDate: "2026-07-07",
    returnTime: "17:00",
    parentPhone: "+234 901 234 5678",
    status: "Approved by HOD",
    createdAt: "2026-06-30 14:10",
    rejectionComment: "",
    rejectedBy: ""
  },
  {
    id: "EXT-9102",
    studentName: "Philip",
    matricNo: "AUL/2024/0001",
    roomNo: "Hall 2, Room 104",
    destination: "Ring Road, Ibadan",
    reason: "University Academic Robotics Summit presentation representation",
    departureDate: "2026-07-02",
    departureTime: "07:30",
    returnDate: "2026-07-04",
    returnTime: "16:00",
    parentPhone: "+234 812 345 6789",
    status: "Approved",
    createdAt: "2026-06-29 11:22",
    rejectionComment: "",
    rejectedBy: ""
  },
  {
    id: "EXT-3382",
    studentName: "Philip",
    matricNo: "AUL/2024/0001",
    roomNo: "Hall 2, Room 104",
    destination: "Trans-Ekulu, Enugu",
    reason: "Specialist optometrist checkup and medical tests",
    departureDate: "2026-06-25",
    departureTime: "10:00",
    returnDate: "2026-06-28",
    returnTime: "18:00",
    parentPhone: "+234 812 345 6789",
    status: "Checked Out",
    createdAt: "2026-06-24 08:30",
    rejectionComment: "",
    rejectedBy: ""
  },
  {
    id: "EXT-1104",
    studentName: "Philip",
    matricNo: "AUL/2024/0001",
    roomNo: "Hall 2, Room 104",
    destination: "Ikeja, Lagos",
    reason: "Off-campus passport registration renewal",
    departureDate: "2026-06-20",
    departureTime: "08:00",
    returnDate: "2026-06-20",
    returnTime: "17:00",
    parentPhone: "+234 812 345 6789",
    status: "Checked In",
    createdAt: "2026-06-19 15:40",
    rejectionComment: "",
    rejectedBy: ""
  },
  {
    id: "EXT-5521",
    studentName: "Philip",
    matricNo: "AUL/2024/0001",
    roomNo: "Hall 2, Room 104",
    destination: "Lekki, Lagos",
    reason: "Family gathering event",
    departureDate: "2026-06-22",
    departureTime: "09:00",
    returnDate: "2026-06-23",
    returnTime: "18:00",
    parentPhone: "+234 812 345 6789",
    status: "Rejected by HOD",
    createdAt: "2026-06-21 10:15",
    rejectionComment: "Incomplete departmental academic clearance for exam week.",
    rejectedBy: "HOD"
  }
];

// Deterministic SVG QR Code Generator
const QRCodeMock = ({ value }) => {
  const gridCells = [];
  const hash = value.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      const isFilled = ((i * j + hash) % 3 === 0) || ((i + j) % 5 === 0);
      if (i > 2 && i < 6 && j > 2 && j < 6) continue;
      if (isFilled) {
        gridCells.push({ x: 25 + i * 5, y: 25 + j * 5 });
      }
    }
  }

  return (
    <div className="relative p-4 bg-white rounded-2xl shadow-inner flex flex-col items-center justify-center border-4 border-indigo-500/20">
      <svg className="w-44 h-44 text-slate-900" viewBox="0 0 100 100">
        {/* Finders */}
        <rect x="5" y="5" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="4" />
        <rect x="10" y="10" width="10" height="10" fill="currentColor" />
        <rect x="75" y="5" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="4" />
        <rect x="80" y="10" width="10" height="10" fill="currentColor" />
        <rect x="5" y="75" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="4" />
        <rect x="10" y="80" width="10" height="10" fill="currentColor" />
        {/* Center Logo */}
        <rect x="42" y="42" width="16" height="16" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="5" fill="#6366f1" />
        {/* Grid Cells */}
        {gridCells.map((cell, idx) => (
          <rect key={idx} x={cell.x} y={cell.y} width="3.5" height="3.5" fill="currentColor" rx="0.5" />
        ))}
      </svg>
      <div className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden">
        <div className="scanner-laser"></div>
      </div>
    </div>
  );
};

export default function App() {
  const [exeats, setExeats] = useState(initialExeats);
  const [activeRole, setActiveRole] = useState('Student'); // Student, HOD, Student Affairs, Security
  const [theme, setTheme] = useState('dark'); // dark, light
  const [toasts, setToasts] = useState([]);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Active student session profile (simulates login state)
  const [currentSessionIndex, setCurrentSessionIndex] = useState(0);
  const activeStudent = studentSessions[currentSessionIndex];

  // Dynamic form state (pre-filled from active session but editable/mandatory inputs)
  const [fullName, setFullName] = useState(activeStudent.name);
  const [matricNo, setMatricNo] = useState(activeStudent.matricNo);
  const [hostelRoom, setHostelRoom] = useState(activeStudent.roomNo);
  const [parentPhone, setParentPhone] = useState(activeStudent.parentPhone);
  
  const [newDestination, setNewDestination] = useState('');
  const [newReason, setNewReason] = useState('');
  const [newDepDate, setNewDepDate] = useState('');
  const [newDepTime, setNewDepTime] = useState('08:00');
  const [newRetDate, setNewRetDate] = useState('');
  const [newRetTime, setNewRetTime] = useState('18:00');
  
  const [selectedExeatPass, setSelectedExeatPass] = useState(null);

  // Modal comments triggers
  const [rejectingExeatId, setRejectingExeatId] = useState(null);
  const [rejectorRole, setRejectorRole] = useState(''); // 'HOD' or 'Student Affairs'
  const [rejectionReason, setRejectionReason] = useState('');

  // Security officer scanning state
  const [scanQuery, setScanQuery] = useState('');
  const [scannedExeat, setScannedExeat] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanMessage, setScanMessage] = useState('');

  // Update form inputs when simulated student login changes
  useEffect(() => {
    setFullName(activeStudent.name);
    setMatricNo(activeStudent.matricNo);
    setHostelRoom(activeStudent.roomNo);
    setParentPhone(activeStudent.parentPhone);
  }, [currentSessionIndex]);

  // Handle document level theme changes
  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, [theme]);

  // Dispatch toast notification
  const triggerSMSToast = (exeat, actionType) => {
    playSound('sms', soundEnabled);
    const timestamp = new Date().toLocaleString([], { hour: '2-digit', minute: '2-digit' });
    let message = "";
    
    if (actionType === 'CHECKOUT') {
      message = `📱 [SIMULATED SMS SENT TO PARENT]: Dear Parent, your ward ${exeat.studentName} has been officially checked out of the university campus on ${exeat.departureDate} at ${timestamp} for ${exeat.destination}.`;
    } else if (actionType === 'CHECKIN') {
      message = `📱 [SIMULATED SMS SENT TO PARENT]: Dear Parent, your ward ${exeat.studentName} has safely returned to campus on ${exeat.returnDate} at ${timestamp}.`;
    }

    const newToast = {
      id: Date.now(),
      message,
      phone: exeat.parentPhone,
      studentName: exeat.studentName,
      time: timestamp
    };

    setToasts((prev) => [newToast, ...prev]);
    setTimeout(() => {
      setToasts((prev) => prev.filter(t => t.id !== newToast.id));
    }, 10000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter(t => t.id !== id));
  };

  // Submit Leave Form
  const handleRequestExeat = (e) => {
    e.preventDefault();

    if (!fullName || !matricNo || !hostelRoom || !parentPhone || !newDestination || !newReason || !newDepDate || !newRetDate) {
      playSound('error', soundEnabled);
      alert("Please fill out all mandatory fields.");
      return;
    }

    const depTimeStr = `${newDepDate}T${newDepTime}`;
    const retTimeStr = `${newRetDate}T${newRetTime}`;
    if (new Date(depTimeStr) >= new Date(retTimeStr)) {
      playSound('error', soundEnabled);
      alert("Return date/time must be after departure date/time.");
      return;
    }

    const newExeat = {
      id: `EXT-${Math.floor(1000 + Math.random() * 9000)}`,
      studentName: fullName,
      matricNo: matricNo,
      roomNo: hostelRoom,
      destination: newDestination,
      reason: newReason,
      departureDate: newDepDate,
      departureTime: newDepTime,
      returnDate: newRetDate,
      returnTime: newRetTime,
      parentPhone: parentPhone,
      status: "Pending HOD", // Lifecycle starts at HOD level
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      rejectionComment: "",
      rejectedBy: ""
    };

    setExeats([newExeat, ...exeats]);
    playSound('success', soundEnabled);
    
    // Clear dynamic inputs
    setNewDestination('');
    setNewReason('');
    setNewDepDate('');
    setNewRetDate('');
  };

  // HOD Approval Action
  const handleHODApprove = (id) => {
    setExeats(exeats.map(ex => {
      if (ex.id === id) {
        playSound('success', soundEnabled);
        return { ...ex, status: 'Approved by HOD' };
      }
      return ex;
    }));
  };

  // Student Affairs Approval Action
  const handleStudentAffairsApprove = (id) => {
    setExeats(exeats.map(ex => {
      if (ex.id === id) {
        playSound('success', soundEnabled);
        return { ...ex, status: 'Approved' };
      }
      return ex;
    }));
  };

  // Rejection Comment Handlers
  const openRejectionModal = (id, role) => {
    setRejectingExeatId(id);
    setRejectorRole(role);
    setRejectionReason('');
  };

  const submitRejection = () => {
    if (!rejectionReason.trim()) {
      alert("Please provide a reason for rejection.");
      return;
    }
    setExeats(exeats.map(ex => {
      if (ex.id === rejectingExeatId) {
        playSound('error', soundEnabled);
        const finalStatus = rejectorRole === 'HOD' ? 'Rejected by HOD' : 'Rejected by Student Affairs';
        return { 
          ...ex, 
          status: finalStatus, 
          rejectionComment: rejectionReason,
          rejectedBy: rejectorRole 
        };
      }
      return ex;
    }));
    setRejectingExeatId(null);
  };

  // Security Scan Simulator
  const handleScanCode = (idToScan) => {
    const id = idToScan || scanQuery;
    if (!id) return;
    
    setIsScanning(true);
    setScannedExeat(null);
    setScanMessage("Initializing scan check...");
    playSound('beep', soundEnabled);

    setTimeout(() => {
      const match = exeats.find(ex => ex.id.toLowerCase() === id.trim().toLowerCase());
      setIsScanning(false);
      if (match) {
        setScannedExeat(match);
        setScanMessage('');
        playSound('success', soundEnabled);
      } else {
        setScanMessage("Exeat Pass not found! Invalid QR code format.");
        playSound('error', soundEnabled);
      }
    }, 850);
  };

  const handleSecurityCheckOut = (id) => {
    const matchedExeat = exeats.find(ex => ex.id === id);
    if (!matchedExeat) return;

    setExeats(exeats.map(ex => {
      if (ex.id === id) {
        const updated = { ...ex, status: 'Checked Out' };
        triggerSMSToast(updated, 'CHECKOUT');
        setScannedExeat(updated);
        return updated;
      }
      return ex;
    }));
  };

  const handleSecurityCheckIn = (id) => {
    const matchedExeat = exeats.find(ex => ex.id === id);
    if (!matchedExeat) return;

    setExeats(exeats.map(ex => {
      if (ex.id === id) {
        const updated = { ...ex, status: 'Checked In' };
        triggerSMSToast(updated, 'CHECKIN');
        setScannedExeat(updated);
        return updated;
      }
      return ex;
    }));
  };

  // Filter exeat history for the active student session ( Alex, Sarah, or Michael )
  const studentExeatHistory = exeats.filter(ex => ex.matricNo === activeStudent.matricNo);

  // Queue Calculations
  const pendingHODCount = exeats.filter(e => e.status === 'Pending HOD').length;
  const pendingSACount = exeats.filter(e => e.status === 'Approved by HOD').length;
  const activeOutCount = exeats.filter(e => e.status === 'Checked Out').length;
  const returnsCount = exeats.filter(e => e.status === 'Checked In').length;
  const totalCount = exeats.length;

  return (
    <div className="min-h-screen pb-20 relative transition-colors duration-450">
      
      {/* 1. TOP HEADER & THEME SWITCHER */}
      <header className="sticky top-0 z-40 w-full px-4 pt-4 pb-2">
        <div className="max-w-6xl mx-auto glass-panel rounded-2xl px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600/20 p-2.5 rounded-xl border border-indigo-500/30 text-indigo-500">
              <Activity className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-indigo-500 via-purple-400 to-pink-500 bg-clip-text text-transparent">
                ExeatFlow
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Anchor University Leave Clearance System</p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3">
            
            {/* Theme Toggle Button */}
            <button
              onClick={() => {
                setTheme(theme === 'dark' ? 'light' : 'dark');
                playSound('beep', soundEnabled);
              }}
              className="p-2.5 rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-500 hover:bg-indigo-500/20 transition-all"
              title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Audio Toggle */}
            <button 
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2.5 rounded-xl border transition-all ${
                soundEnabled 
                  ? 'bg-indigo-500/15 border-indigo-500/25 text-indigo-500' 
                  : 'bg-slate-500/10 border-slate-700/20 text-slate-500'
              }`}
              title={soundEnabled ? "Mute sound" : "Unmute sound"}
            >
              {soundEnabled ? <Volume2 className="w-4.5 h-4.5" /> : <VolumeX className="w-4.5 h-4.5" />}
            </button>

            {/* Role Switcher Nav */}
            <div className="flex items-center bg-slate-950/80 p-1 rounded-xl border border-white/10">
              {[
                { name: 'Student', icon: User, color: 'text-sky-400' },
                { name: 'HOD', icon: GraduationCap, color: 'text-orange-400' },
                { name: 'Student Affairs', icon: Shield, color: 'text-amber-400' },
                { name: 'Security', icon: QrCode, color: 'text-emerald-400' }
              ].map((role) => {
                const Icon = role.icon;
                const isSelected = activeRole === role.name;
                return (
                  <button
                    key={role.name}
                    onClick={() => {
                      setActiveRole(role.name);
                      playSound('beep', soundEnabled);
                    }}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold tracking-wider transition-all duration-200 ${
                      isSelected 
                        ? 'bg-slate-800 border border-white/10 text-white shadow-lg' 
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${role.color}`} />
                    <span className="hidden lg:inline">{role.name}</span>
                  </button>
                );
              })}
            </div>

          </div>
        </div>
      </header>

      {/* Main Layout Area */}
      <main className="max-w-6xl mx-auto px-4 mt-6">
        
        {/* -------------------- ACTIVE SIMULATION CONTEXT -------------------- */}
        <div className="mb-6 flex flex-col sm:flex-row items-center justify-between bg-slate-900/40 dark:bg-slate-900/20 border border-indigo-500/10 rounded-2xl px-6 py-4 glass-light gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping"></div>
            <p className="text-sm">
              Active Session: <strong className="font-semibold">{activeRole} Panel</strong>
            </p>
          </div>
          
          {/* Simulated Login Switcher for Student Testing */}
          {activeRole === 'Student' && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">Simulated Account:</span>
              <select
                value={currentSessionIndex}
                onChange={(e) => {
                  setCurrentSessionIndex(Number(e.target.value));
                  playSound('beep', soundEnabled);
                }}
                className="bg-slate-950 text-slate-200 text-xs rounded-lg border border-indigo-500/20 px-2 py-1 focus:outline-none"
              >
                {studentSessions.map((student, idx) => (
                  <option key={idx} value={idx}>{student.name} ({student.matricNo})</option>
                ))}
              </select>
            </div>
          )}

          <p className="text-xs text-slate-500 font-mono hidden sm:block">
            Gate Gateway Status: <span className="text-emerald-500 font-semibold uppercase">ONLINE</span>
          </p>
        </div>

        {/* -------------------- 2. STUDENT VIEW -------------------- */}
        {activeRole === 'Student' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Column */}
            <div className="lg:col-span-5 glass-panel rounded-3xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl"></div>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-indigo-500/15 rounded-lg text-indigo-500">
                  <PlusCircle className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold">Request Academic Exeat</h2>
              </div>

              <div className="mb-5 p-4 rounded-xl bg-slate-950/60 dark:bg-slate-950/30 border border-white/5 text-xs text-slate-400 space-y-2">
                <div className="flex justify-between">
                  <span>Authorized Student:</span>
                  <span className="text-indigo-400 font-semibold">{activeStudent.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Matriculation ID:</span>
                  <span className="text-slate-300 font-mono">{activeStudent.matricNo}</span>
                </div>
                <div className="flex justify-between">
                  <span>Hall Allocation:</span>
                  <span className="text-slate-300">{activeStudent.roomNo}</span>
                </div>
              </div>

              <form onSubmit={handleRequestExeat} className="space-y-4">
                
                {/* Expanded Form Fields - Mandatory */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      readOnly
                      className="w-full px-3 py-2 rounded-lg glass-input text-xs opacity-75 cursor-not-allowed select-none bg-slate-950/20"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">
                      Matric Number *
                    </label>
                    <input
                      type="text"
                      value={matricNo}
                      readOnly
                      className="w-full px-3 py-2 rounded-lg glass-input text-xs font-mono opacity-75 cursor-not-allowed select-none bg-slate-950/20"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">
                      Hostel Room *
                    </label>
                    <input
                      type="text"
                      value={hostelRoom}
                      readOnly
                      className="w-full px-3 py-2 rounded-lg glass-input text-xs opacity-75 cursor-not-allowed select-none bg-slate-950/20"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">
                      Parent's Phone *
                    </label>
                    <input
                      type="text"
                      value={parentPhone}
                      onChange={(e) => setParentPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg glass-input text-xs font-mono"
                      required
                    />
                  </div>
                </div>

                <hr className="border-indigo-500/10 my-1" />

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1.5 uppercase tracking-wider">
                    Travel Destination Address *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      placeholder="e.g. Garki, Abuja"
                      value={newDestination}
                      onChange={(e) => setNewDestination(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-xs"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1.5 uppercase tracking-wider">
                    Exeat Reason Detail *
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <textarea
                      placeholder="Detail the academic or personal reason for release request"
                      rows="2"
                      value={newReason}
                      onChange={(e) => setNewReason(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-xs resize-none"
                      required
                    ></textarea>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">
                      Departure Date
                    </label>
                    <input
                      type="date"
                      value={newDepDate}
                      onChange={(e) => setNewDepDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">
                      Time
                    </label>
                    <input
                      type="time"
                      value={newDepTime}
                      onChange={(e) => setNewDepTime(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">
                      Return Date
                    </label>
                    <input
                      type="date"
                      value={newRetDate}
                      onChange={(e) => setNewRetDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">
                      Time
                    </label>
                    <input
                      type="time"
                      value={newRetTime}
                      onChange={(e) => setNewRetTime(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-700 hover:from-indigo-500 hover:to-purple-600 text-white font-bold text-xs tracking-wider shadow-md hover:shadow-indigo-500/20 transition-all duration-200 active:scale-[0.98]"
                >
                  Submit Request
                </button>
              </form>
            </div>

            {/* History Column (Restricted to logged in student) */}
            <div className="lg:col-span-7 glass-panel rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-sky-500/10 rounded-lg text-sky-500">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-bold">Your Personal Exeat Logs</h2>
                </div>
                <span className="text-[11px] px-2.5 py-1 rounded-full bg-slate-900 border border-white/5 text-slate-400 font-mono">
                  {studentExeatHistory.length} Matches
                </span>
              </div>

              {studentExeatHistory.length === 0 ? (
                <div className="text-center py-20 text-slate-500">
                  <AlertCircle className="w-12 h-12 mx-auto mb-3 text-slate-600" />
                  <p className="text-sm">No exeat records found for matric code: <strong>{activeStudent.matricNo}</strong></p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
                  {studentExeatHistory.map((ex) => {
                    const isPassAvailable = ex.status === 'Approved' || ex.status === 'Checked Out';
                    return (
                      <div key={ex.id} className="glass-card rounded-2xl p-5 relative overflow-hidden">
                        
                        {/* Status side indicators */}
                        <div className={`absolute top-0 left-0 bottom-0 w-1 ${
                          ex.status === 'Pending HOD' ? 'bg-orange-500' :
                          ex.status === 'Approved by HOD' ? 'bg-sky-500 animate-pulse' :
                          ex.status === 'Approved' ? 'bg-emerald-500' :
                          ex.status === 'Checked Out' ? 'bg-indigo-500' :
                          ex.status === 'Checked In' ? 'bg-slate-500' : 'bg-rose-500'
                        }`}></div>

                        <div className="flex flex-wrap items-start justify-between gap-3 mb-3.5">
                          <div>
                            <span className="text-xs font-mono text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20 mr-2">
                              {ex.id}
                            </span>
                            <span className="text-[10px] text-slate-500">{ex.createdAt}</span>
                          </div>
                          
                          {/* Badge */}
                          <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold border ${
                            ex.status === 'Pending HOD' ? 'bg-orange-500/10 border-orange-500/30 text-orange-400' :
                            ex.status === 'Approved by HOD' ? 'bg-sky-500/10 border-sky-500/30 text-sky-400' :
                            ex.status === 'Approved' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                            ex.status === 'Checked Out' ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400' :
                            ex.status === 'Checked In' ? 'bg-slate-500/10 border-slate-500/30 text-slate-400' :
                            'bg-rose-500/10 border-rose-500/30 text-rose-400'
                          }`}>
                            {ex.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-3 text-xs">
                          <div><span className="text-slate-500 font-medium">To:</span> <strong className="text-slate-300">{ex.destination}</strong></div>
                          <div><span className="text-slate-500 font-medium">Parent Contact:</span> <strong className="text-slate-300 font-mono">{ex.parentPhone}</strong></div>
                          <div><span className="text-slate-500 font-medium">Depart:</span> <strong className="text-slate-300">{ex.departureDate} @ {ex.departureTime}</strong></div>
                          <div><span className="text-slate-500 font-medium">Return:</span> <strong className="text-slate-300">{ex.returnDate} @ {ex.returnTime}</strong></div>
                        </div>

                        <div className="bg-slate-950/40 dark:bg-slate-900/10 border border-white/5 rounded-xl p-3 text-xs mb-3">
                          <p><strong className="text-slate-500">Reason:</strong> <span className="text-slate-400">{ex.reason}</span></p>
                          {(ex.status.startsWith('Rejected')) && ex.rejectionComment && (
                            <div className="mt-2.5 p-2 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg">
                              <strong>Rejected by {ex.rejectedBy}:</strong> {ex.rejectionComment}
                            </div>
                          )}
                        </div>

                        {isPassAvailable && (
                          <div className="flex justify-end">
                            <button
                              onClick={() => {
                                setSelectedExeatPass(ex);
                                playSound('beep', soundEnabled);
                              }}
                              className="flex items-center gap-1.5 text-[10px] font-bold bg-indigo-600 text-white px-3.5 py-1.5 rounded-lg hover:bg-indigo-500 transition shadow-sm active:scale-95"
                            >
                              <QrCode className="w-3.5 h-3.5" />
                              View QR Pass
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* -------------------- 3. HOD WORKSPACE -------------------- */}
        {activeRole === 'HOD' && (
          <div className="space-y-6">
            
            {/* Quick Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Pending Dept Approval', val: pendingHODCount, icon: GraduationCap, color: 'text-orange-400', bg: 'bg-orange-500/10' },
                { label: 'Pending SA Approval', val: pendingSACount, icon: Shield, color: 'text-sky-400', bg: 'bg-sky-500/10' },
                { label: 'Active Off-Campus', val: activeOutCount, icon: MapPin, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
                { label: 'Total Historical Records', val: totalCount, icon: FileText, color: 'text-slate-400', bg: 'bg-slate-500/10' }
              ].map((stat, i) => (
                <div key={i} className="glass-panel rounded-2xl p-4 flex items-center gap-4">
                  <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.color} shrink-0`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xl font-bold font-mono">{stat.val}</p>
                    <p className="text-[10px] text-slate-500">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Dashboard Queue */}
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-orange-500/15 text-orange-400 rounded-lg">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-bold">HOD Leave Authorization Queue</h2>
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-slate-950 text-orange-400 font-bold border border-orange-500/20">
                  {pendingHODCount} Awaiting Review
                </span>
              </div>

              {pendingHODCount === 0 ? (
                <div className="text-center py-20 text-slate-500">
                  <CheckCircle2 className="w-14 h-14 mx-auto mb-3 text-emerald-500/40" />
                  <h3 className="font-bold mb-1">Queue Clear</h3>
                  <p className="text-xs">No pending student leaves require Head of Department approval.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {exeats.filter(ex => ex.status === 'Pending HOD').map((ex) => (
                    <div key={ex.id} className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col lg:flex-row items-stretch justify-between gap-5">
                      
                      <div className="space-y-2.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-[10px] font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                            {ex.id}
                          </span>
                          <h3 className="text-sm font-bold">{ex.studentName}</h3>
                          <span className="text-xs text-slate-500 font-mono">({ex.matricNo}) - Room {ex.roomNo}</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-400">
                          <div><strong>Destination:</strong> {ex.destination}</div>
                          <div><strong>Guardian Phone:</strong> <span className="font-mono">{ex.parentPhone}</span></div>
                          <div><strong>Departure Window:</strong> {ex.departureDate} @ {ex.departureTime}</div>
                          <div><strong>Intended Return:</strong> {ex.returnDate} @ {ex.returnTime}</div>
                        </div>

                        <div className="bg-slate-950/60 dark:bg-slate-900/10 p-3 rounded-xl border border-white/5 text-xs text-slate-400">
                          <strong>Exeat Purpose:</strong> {ex.reason}
                        </div>
                      </div>

                      {/* HOD Actions */}
                      <div className="flex lg:flex-col items-center justify-end gap-3 shrink-0 border-t lg:border-t-0 lg:border-l border-white/5 pt-4 lg:pt-0 lg:pl-5">
                        <button
                          onClick={() => handleHODApprove(ex.id)}
                          className="w-full lg:w-32 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs tracking-wider transition-all"
                        >
                          Approve (HOD)
                        </button>
                        <button
                          onClick={() => openRejectionModal(ex.id, 'HOD')}
                          className="w-full lg:w-32 py-2.5 px-4 rounded-xl bg-rose-600/15 hover:bg-rose-600 border border-rose-500/25 hover:border-transparent active:scale-95 text-rose-400 hover:text-white font-bold text-xs tracking-wider transition-all"
                        >
                          Reject
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>
        )}

        {/* -------------------- 4. STUDENT AFFAIRS (WARDEN) WORKSPACE -------------------- */}
        {activeRole === 'Student Affairs' && (
          <div className="space-y-6">
            
            {/* Quick Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Awaiting Dept Approval', val: pendingHODCount, icon: GraduationCap, color: 'text-orange-400', bg: 'bg-orange-500/10' },
                { label: 'Awaiting Student Affairs', val: pendingSACount, icon: Shield, color: 'text-sky-400', bg: 'bg-sky-500/10' },
                { label: 'Active Out', val: activeOutCount, icon: MapPin, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
                { label: 'Total Leaves Logged', val: totalCount, icon: FileText, color: 'text-slate-400', bg: 'bg-slate-500/10' }
              ].map((stat, i) => (
                <div key={i} className="glass-panel rounded-2xl p-4 flex items-center gap-4">
                  <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.color} shrink-0`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xl font-bold font-mono">{stat.val}</p>
                    <p className="text-[10px] text-slate-500">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Student Affairs Dashboard */}
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-sky-500/15 text-sky-400 rounded-lg">
                    <Shield className="w-5 h-5 animate-pulse" />
                  </div>
                  <h2 className="text-lg font-bold">Student Affairs Approval Terminal</h2>
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-slate-950 text-sky-400 font-bold border border-sky-500/20">
                  {pendingSACount} Ready for Review
                </span>
              </div>

              {/* Student affairs only sees requests already approved by HOD */}
              {pendingSACount === 0 ? (
                <div className="text-center py-20 text-slate-500">
                  <CheckCircle2 className="w-14 h-14 mx-auto mb-3 text-sky-500/40" />
                  <h3 className="font-bold mb-1">Queue Clear</h3>
                  <p className="text-xs">No HOD-cleared leaves are currently pending Student Affairs signoff.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {exeats.filter(ex => ex.status === 'Approved by HOD').map((ex) => (
                    <div key={ex.id} className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col lg:flex-row items-stretch justify-between gap-5">
                      
                      <div className="space-y-2.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-[10px] font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                            {ex.id}
                          </span>
                          <h3 className="text-sm font-bold">{ex.studentName}</h3>
                          <span className="text-xs text-slate-500 font-mono">({ex.matricNo}) - Room {ex.roomNo}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                            ✓ Cleared by HOD
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-400">
                          <div><strong>To:</strong> {ex.destination}</div>
                          <div><strong>Guardian Phone:</strong> <span className="font-mono">{ex.parentPhone}</span></div>
                          <div><strong>Departure:</strong> {ex.departureDate} @ {ex.departureTime}</div>
                          <div><strong>Expected Return:</strong> {ex.returnDate} @ {ex.returnTime}</div>
                        </div>

                        <div className="bg-slate-950/60 dark:bg-slate-900/10 p-3 rounded-xl border border-white/5 text-xs text-slate-400">
                          <strong>Exeat Purpose:</strong> {ex.reason}
                        </div>
                      </div>

                      {/* Student Affairs Action Buttons */}
                      <div className="flex lg:flex-col items-center justify-end gap-3 shrink-0 border-t lg:border-t-0 lg:border-l border-white/5 pt-4 lg:pt-0 lg:pl-5">
                        <button
                          onClick={() => handleStudentAffairsApprove(ex.id)}
                          className="w-full lg:w-32 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs tracking-wider transition-all"
                        >
                          Approve Exeat
                        </button>
                        <button
                          onClick={() => openRejectionModal(ex.id, 'Student Affairs')}
                          className="w-full lg:w-32 py-2.5 px-4 rounded-xl bg-rose-600/15 hover:bg-rose-600 border border-rose-500/25 hover:border-transparent active:scale-95 text-rose-400 hover:text-white font-bold text-xs tracking-wider transition-all"
                        >
                          Reject
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>
        )}

        {/* -------------------- 5. SECURITY OFFICER WORKSPACE -------------------- */}
        {activeRole === 'Security' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
            
            {/* Left Console */}
            <div className="lg:col-span-5 glass-panel rounded-3xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-28 h-28 bg-emerald-500/5 rounded-full blur-3xl"></div>
              
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-emerald-500/15 rounded-lg text-emerald-400">
                  <QrCode className="w-5 h-5 animate-pulse" />
                </div>
                <h2 className="text-lg font-bold">Gate Clearance Terminal</h2>
              </div>

              {/* Scanning Simulator */}
              <div className="mb-6 p-4 rounded-2xl bg-slate-950/80 border border-white/5 text-center flex flex-col items-center justify-center relative min-h-[200px]">
                {isScanning ? (
                  <div className="space-y-4">
                    <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="text-xs font-mono text-indigo-400 tracking-wider uppercase animate-pulse">
                      Analyzing Gate Pass Database...
                    </p>
                  </div>
                ) : scannedExeat ? (
                  <div className="space-y-3 w-full">
                    <div className="inline-flex p-2 bg-emerald-500/10 rounded-full text-emerald-400 border border-emerald-500/20">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-sm font-bold">Pass Scan Verified</h3>
                    <p className="text-xs text-slate-400 font-mono">ID: {scannedExeat.id}</p>
                    <button 
                      onClick={() => {
                        setScannedExeat(null);
                        setScanQuery('');
                      }}
                      className="text-xs text-indigo-400 hover:text-indigo-300 font-medium underline"
                    >
                      Clear Scan Terminal
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4 w-full py-4">
                    <QrCode className="w-12 h-12 mx-auto text-slate-600 animate-pulse-slow" />
                    <p className="text-xs text-slate-400 max-w-[200px] mx-auto leading-relaxed">
                      Scan or search for a Student's Exeat ID. Use the Quick-Scan triggers on the right to test.
                    </p>
                  </div>
                )}
              </div>

              {/* ID Input */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">
                    Scan Input Exeat ID
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      placeholder="e.g. EXT-9102"
                      value={scanQuery}
                      onChange={(e) => setScanQuery(e.target.value.toUpperCase())}
                      className="w-full pl-10 pr-24 py-3 rounded-xl glass-input text-sm font-mono tracking-wider"
                      onKeyDown={(e) => e.key === 'Enter' && handleScanCode()}
                    />
                    <button
                      onClick={() => handleScanCode()}
                      disabled={isScanning || !scanQuery}
                      className="absolute right-2 top-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-850 disabled:text-slate-600 px-4 py-1.5 rounded-lg text-xs font-bold text-white transition-all shadow-md"
                    >
                      Verify
                    </button>
                  </div>
                </div>

                {scanMessage && (
                  <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{scanMessage}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Results Dashboard */}
            <div className="lg:col-span-7 space-y-6">
              {scannedExeat ? (
                <div className="glass-panel rounded-3xl p-6 relative overflow-hidden border-2 border-indigo-500/25">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl"></div>
                  
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-indigo-500/10">
                    <h3 className="font-bold text-base">Clearance Status check</h3>
                    <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold border ${
                      scannedExeat.status === 'Approved' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 animate-pulse' :
                      scannedExeat.status === 'Checked Out' ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400' :
                      scannedExeat.status === 'Checked In' ? 'bg-slate-500/10 border-slate-500/30 text-slate-400' :
                      scannedExeat.status.startsWith('Pending') ? 'bg-orange-500/10 border-orange-500/30 text-orange-400' :
                      'bg-rose-500/10 border-rose-500/30 text-rose-400'
                    }`}>
                      {scannedExeat.status}
                    </span>
                  </div>

                  {/* Profile Match */}
                  <div className="flex flex-col md:flex-row items-center gap-6 mb-5 p-4 rounded-2xl bg-slate-950/60 dark:bg-slate-950/20 border border-white/5">
                    <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-indigo-500/40 flex items-center justify-center text-slate-400 shrink-0">
                      <User className="w-8 h-8" />
                    </div>
                    <div className="space-y-1 text-center md:text-left flex-1">
                      <h4 className="text-base font-bold">{scannedExeat.studentName}</h4>
                      <div className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-1 text-xs font-mono text-slate-500">
                        <span>Matric: {scannedExeat.matricNo}</span>
                        <span>Hostel: {scannedExeat.roomNo}</span>
                      </div>
                      <p className="text-xs text-indigo-400 font-mono">Parent Phone: {scannedExeat.parentPhone}</p>
                    </div>
                  </div>

                  <div className="space-y-3.5 text-xs mb-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-slate-500 block mb-0.5">Approved Departure</span>
                        <strong className="text-slate-300">{scannedExeat.departureDate} @ {scannedExeat.departureTime}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block mb-0.5">Expected Return</span>
                        <strong className="text-slate-300">{scannedExeat.returnDate} @ {scannedExeat.returnTime}</strong>
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-500 block mb-0.5">Clearence Destination</span>
                      <strong className="text-slate-300">{scannedExeat.destination}</strong>
                    </div>
                    <div className="bg-slate-950/60 p-3 rounded-xl border border-white/5 text-slate-400">
                      <span className="text-slate-500 block mb-1 font-semibold">Exeat Reason</span>
                      {scannedExeat.reason}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="border-t border-white/5 pt-4">
                    
                    {scannedExeat.status === 'Approved' && (
                      <div>
                        <div className="mb-4 flex items-center gap-2 text-emerald-400 text-xs font-medium">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>Student cleared to depart. Tap below to check-out student and alert parent.</span>
                        </div>
                        <button
                          onClick={() => handleSecurityCheckOut(scannedExeat.id)}
                          className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs tracking-wider transition shadow-md"
                        >
                          Check Out & Dispatch Parent SMS
                        </button>
                      </div>
                    )}

                    {scannedExeat.status === 'Checked Out' && (
                      <div>
                        <div className="mb-4 flex items-center gap-2 text-indigo-400 text-xs font-medium">
                          <Info className="w-4 h-4 shrink-0" />
                          <span>Student is currently off-campus. Tap below to log return and alert parent.</span>
                        </div>
                        <button
                          onClick={() => handleSecurityCheckIn(scannedExeat.id)}
                          className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-bold text-xs tracking-wider transition shadow-md"
                        >
                          Check In & Dispatch Parent SMS
                        </button>
                      </div>
                    )}

                    {scannedExeat.status === 'Checked In' && (
                      <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 text-slate-500 text-xs flex items-center gap-3">
                        <CheckCircle2 className="w-6 h-6 shrink-0 text-slate-600" />
                        <div>
                          <strong className="text-slate-300 block mb-0.5">Clearance Complete</strong>
                          This exeat has already been completed. Student has safely returned.
                        </div>
                      </div>
                    )}

                    {scannedExeat.status.startsWith('Pending') && (
                      <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/25 text-orange-400 text-xs flex items-center gap-3">
                        <AlertCircle className="w-6 h-6 shrink-0" />
                        <div>
                          <strong className="block mb-0.5">Authorization Required ({scannedExeat.status})</strong>
                          This exeat has not completed the multi-level hierarchy approval flow. HOD and Student Affairs approvals are required.
                        </div>
                      </div>
                    )}

                    {scannedExeat.status.startsWith('Rejected') && (
                      <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-400 text-xs flex items-center gap-3">
                        <XCircle className="w-6 h-6 shrink-0" />
                        <div>
                          <strong className="block mb-0.5">Gate Clearance Denied</strong>
                          This exeat request was rejected by {scannedExeat.rejectedBy}.
                          {scannedExeat.rejectionComment && (
                            <span className="block mt-1 italic text-slate-500">Reason: "{scannedExeat.rejectionComment}"</span>
                          )}
                        </div>
                      </div>
                    )}

                  </div>

                </div>
              ) : (
                <div className="glass-panel rounded-3xl p-8 text-center text-slate-500 py-16">
                  <Search className="w-12 h-12 mx-auto mb-3 text-slate-600" />
                  <h3 className="font-bold mb-1">Terminal Standby</h3>
                  <p className="text-xs max-w-sm mx-auto leading-relaxed">
                    Awaiting scan inputs. Click one of the quick mock barcode triggers below to simulate a gate sweep.
                  </p>
                </div>
              )}

              {/* QUICK SCAN SIMULATOR */}
              <div className="glass-panel rounded-3xl p-6">
                <h3 className="text-xs font-bold mb-4 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  Quick Scan Simulator Panel (HOD / Student Affairs Lifecycle)
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {exeats.map((ex) => (
                    <button
                      key={ex.id}
                      onClick={() => handleScanCode(ex.id)}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 dark:bg-slate-950/20 border border-white/5 text-left text-xs hover:border-indigo-500/35 hover:bg-indigo-500/5 transition group"
                    >
                      <div>
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="font-mono font-bold text-indigo-400">{ex.id}</span>
                          <span className="truncate max-w-[120px] font-medium text-slate-300">{ex.studentName}</span>
                        </div>
                        <span className="text-slate-500 block truncate max-w-[200px] text-[10px]">{ex.destination}</span>
                      </div>
                      
                      <div className="flex items-center gap-1.5 shrink-0 ml-2">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${
                          ex.status === 'Approved' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                          ex.status === 'Checked Out' ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' :
                          ex.status === 'Checked In' ? 'bg-slate-500/10 border-slate-500/20 text-slate-500' :
                          ex.status.startsWith('Pending') ? 'bg-orange-500/10 border-orange-500/20 text-orange-400' :
                          'bg-rose-500/10 border-rose-500/20 text-rose-400'
                        }`}>
                          {ex.status.replace('by ', '')}
                        </span>
                        <Maximize2 className="w-3 h-3 text-slate-500 group-hover:text-indigo-400 transition" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* -------------------- 6. QR PASS MODAL (STUDENT) -------------------- */}
      {selectedExeatPass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-sm glass-panel rounded-3xl p-6 relative overflow-hidden border border-white/10 shadow-2xl animate-scaleIn">
            
            <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
              <h3 className="font-bold text-base flex items-center gap-2">
                <QrCode className="w-4 h-4 text-indigo-500" />
                Active Student Gatepass
              </h3>
              <button
                onClick={() => setSelectedExeatPass(null)}
                className="p-1 rounded-lg bg-slate-900 border border-white/10 text-slate-400 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-center mb-4">
              <h4 className="font-bold text-xs uppercase tracking-wider">Anchor University, Lagos</h4>
              <p className="text-[9px] text-indigo-400 tracking-widest font-mono">SECURITY EXIT AUTHORIZATION</p>
            </div>

            <div className="flex justify-center mb-4">
              <QRCodeMock value={selectedExeatPass.id} />
            </div>

            <div className="space-y-2 text-xs bg-slate-950/80 p-4 rounded-xl border border-white/5 font-mono mb-4 text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-500">Exeat ID:</span>
                <span className="text-indigo-400 font-bold">{selectedExeatPass.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Student:</span>
                <span className="text-slate-200">{selectedExeatPass.studentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Matric ID:</span>
                <span className="text-slate-200">{selectedExeatPass.matricNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Approval status:</span>
                <span className="text-emerald-400 font-bold">{selectedExeatPass.status}</span>
              </div>
              <hr className="border-white/5" />
              <div>
                <span className="text-slate-500 block mb-0.5">Travel Clearance:</span>
                <span className="text-slate-200 block text-xs">{selectedExeatPass.destination}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <span className="text-slate-500 block text-[9px]">Depart:</span>
                  <span className="text-slate-300 text-[10px]">{selectedExeatPass.departureDate}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[9px]">Return:</span>
                  <span className="text-slate-300 text-[10px]">{selectedExeatPass.returnDate}</span>
                </div>
              </div>
            </div>

            <div className="text-center text-[10px] text-slate-500 bg-slate-950 p-2 rounded-lg border border-white/5 leading-relaxed">
              Show this code to security guards at the Gate. Dispatches SMS confirmation automatically.
            </div>

          </div>
        </div>
      )}

      {/* -------------------- 7. GENERAL REJECTION MODAL -------------------- */}
      {rejectingExeatId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-md glass-panel rounded-3xl p-6 relative border border-white/10 shadow-2xl">
            
            <h3 className="font-bold text-base mb-4 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-rose-500" />
              Reject Request: {rejectingExeatId}
            </h3>

            <p className="text-xs text-slate-500 mb-3">
              Declining this exeat as **{rejectorRole}**. Please provide the reason below:
            </p>

            <textarea
              className="w-full p-4 rounded-xl glass-input text-xs mb-4 focus:ring-1 focus:ring-indigo-500 resize-none"
              placeholder="e.g. Incomplete supporting documents or overlapping exams."
              rows="3"
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
            ></textarea>

            <div className="flex items-center gap-3">
              <button
                onClick={submitRejection}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 active:scale-95 text-white font-bold text-xs tracking-wider transition-all"
              >
                Confirm Rejection
              </button>
              <button
                onClick={() => setRejectingExeatId(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 border border-white/5 active:scale-95 font-bold text-xs tracking-wider transition-all"
              >
                Cancel
              </button>
            </div>

          </div>
        </div>
      )}

      {/* -------------------- 8. SMS SIMULATOR FLOATING TOASTS -------------------- */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4 max-w-md w-full px-4 sm:px-0">
        {toasts.map((toast) => (
          <div 
            key={toast.id}
            className="w-full bg-slate-900 border border-indigo-500/40 rounded-2xl sms-toast-glow text-slate-100 flex flex-col overflow-hidden animate-slideIn"
          >
            <div className="bg-indigo-600 px-4 py-2 flex items-center justify-between text-[10px] font-bold tracking-wider text-indigo-100">
              <span className="flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 fill-indigo-200 text-indigo-600 shrink-0" />
                SIMULATED SMS CARRIER
              </span>
              <div className="flex items-center gap-2">
                <span className="font-mono">{toast.time}</span>
                <button 
                  onClick={() => removeToast(toast.id)}
                  className="hover:text-white bg-indigo-700 p-0.5 rounded transition"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            </div>
            
            <div className="p-4 text-xs font-mono leading-relaxed bg-slate-950/95 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/15 shrink-0 mt-0.5">
                <Phone className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 block">Sent to Parent: {toast.phone}</span>
                <p className="text-slate-200">{toast.message}</p>
              </div>
            </div>
            
            <div className="h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500"></div>
          </div>
        ))}
      </div>

    </div>
  );
}
