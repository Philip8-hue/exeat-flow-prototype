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
  HelpCircle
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
      // Short scanning beep
      osc.type = 'sine';
      osc.frequency.setValueAtTime(950, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } else if (type === 'sms') {
      // Double message chime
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
      // High pitched double beep
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.exponentialRampToValueAtTime(1046.50, ctx.currentTime + 0.15); // C6
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } else if (type === 'error') {
      // Low buzz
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

// Initial state with mock exeat records
const initialExeats = [
  {
    id: "EXT-8291",
    studentName: "Alex Johnson",
    matricNo: "H20/ENG/045",
    roomNo: "Hall 3, Room 204",
    destination: "Lagos Island, Lagos",
    reason: "Severe dental checkup and brief family visit",
    departureDate: "2026-06-20",
    departureTime: "08:00",
    returnDate: "2026-06-24",
    returnTime: "18:00",
    parentPhone: "+234 812 345 6789",
    status: "Pending",
    createdAt: "2026-06-18 09:30",
    rejectionComment: ""
  },
  {
    id: "EXT-4029",
    studentName: "Sarah Adebayo",
    matricNo: "H20/SCI/112",
    roomNo: "Hall 1, Room 102",
    destination: "Garki Area, Abuja",
    reason: "Immediate sister's wedding ceremony and family gathering",
    departureDate: "2026-06-19",
    departureTime: "09:00",
    returnDate: "2026-06-23",
    returnTime: "17:00",
    parentPhone: "+234 901 234 5678",
    status: "Approved",
    createdAt: "2026-06-17 14:10",
    rejectionComment: ""
  },
  {
    id: "EXT-9102",
    studentName: "Michael Okafor",
    matricNo: "H19/BUSS/089",
    roomNo: "Hall 4, Room 311",
    destination: "Ring Road, Ibadan",
    reason: "Representing university at the National Student Robotics Summit",
    departureDate: "2026-06-18",
    departureTime: "07:30",
    returnDate: "2026-06-21",
    returnTime: "16:00",
    parentPhone: "+234 803 987 6543",
    status: "Checked Out",
    createdAt: "2026-06-16 11:22",
    rejectionComment: ""
  },
  {
    id: "EXT-3382",
    studentName: "Emily Chen",
    matricNo: "H21/MED/004",
    roomNo: "Hall 2, Room 015",
    destination: "Trans-Ekulu, Enugu",
    reason: "Specialist optometrist checkup and medical tests",
    departureDate: "2026-06-15",
    departureTime: "10:00",
    returnDate: "2026-06-15",
    returnTime: "18:00",
    parentPhone: "+234 705 444 8888",
    status: "Checked In",
    createdAt: "2026-06-15 08:30",
    rejectionComment: ""
  }
];

// Beautiful Mock QR Code Drawing Component using custom deterministic blocks
const QRCodeMock = ({ value }) => {
  // Generate a mock QR grid based on character hashes of the ID to look authentic
  const gridCells = [];
  const hash = value.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      const isFilled = ((i * j + hash) % 3 === 0) || ((i + j) % 5 === 0);
      // Keep outer borders and center logo area relatively clean
      if (i > 2 && i < 6 && j > 2 && j < 6) continue;
      if (isFilled) {
        gridCells.push({ x: 25 + i * 5, y: 25 + j * 5 });
      }
    }
  }

  return (
    <div className="relative p-4 bg-white rounded-2xl shadow-inner flex flex-col items-center justify-center border-4 border-indigo-500/20">
      <svg className="w-44 h-44 text-slate-900" viewBox="0 0 100 100">
        {/* Finder pattern 1 (Top Left) */}
        <rect x="5" y="5" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="4" />
        <rect x="10" y="10" width="10" height="10" fill="currentColor" />
        {/* Finder pattern 2 (Top Right) */}
        <rect x="75" y="5" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="4" />
        <rect x="80" y="10" width="10" height="10" fill="currentColor" />
        {/* Finder pattern 3 (Bottom Left) */}
        <rect x="5" y="75" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="4" />
        <rect x="10" y="80" width="10" height="10" fill="currentColor" />
        
        {/* Center Graphic */}
        <rect x="42" y="42" width="16" height="16" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="5" fill="#6366f1" />
        
        {/* Render Generated Grid */}
        {gridCells.map((cell, idx) => (
          <rect key={idx} x={cell.x} y={cell.y} width="3.5" height="3.5" fill="currentColor" rx="0.5" />
        ))}
      </svg>
      {/* Scanning effect line overlay */}
      <div className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden">
        <div className="scanner-laser"></div>
      </div>
    </div>
  );
};

export default function App() {
  const [exeats, setExeats] = useState(initialExeats);
  const [activeRole, setActiveRole] = useState('Student'); // 'Student', 'Warden', 'Security'
  const [toasts, setToasts] = useState([]);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Student specific state
  const [studentProfile, setStudentProfile] = useState({
    name: "Alex Johnson",
    matricNo: "H20/ENG/045",
    roomNo: "Hall 3, Room 204",
    parentPhone: "+234 812 345 6789"
  });
  const [newDestination, setNewDestination] = useState('');
  const [newReason, setNewReason] = useState('');
  const [newDepDate, setNewDepDate] = useState('');
  const [newDepTime, setNewDepTime] = useState('08:00');
  const [newRetDate, setNewRetDate] = useState('');
  const [newRetTime, setNewRetTime] = useState('18:00');
  const [selectedExeatPass, setSelectedExeatPass] = useState(null);

  // Warden specific state
  const [rejectingExeatId, setRejectingExeatId] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');

  // Security officer state
  const [scanQuery, setScanQuery] = useState('');
  const [scannedExeat, setScannedExeat] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanMessage, setScanMessage] = useState('');

  // Handle toast notification creation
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

    // Auto dismiss after 10 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter(t => t.id !== newToast.id));
    }, 10000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter(t => t.id !== id));
  };

  // Student Form Submission
  const handleRequestExeat = (e) => {
    e.preventDefault();

    if (!newDestination || !newReason || !newDepDate || !newRetDate) {
      playSound('error', soundEnabled);
      alert("Please fill out all fields.");
      return;
    }

    // Verify date ordering
    const depTimeStr = `${newDepDate}T${newDepTime}`;
    const retTimeStr = `${newRetDate}T${newRetTime}`;
    if (new Date(depTimeStr) >= new Date(retTimeStr)) {
      playSound('error', soundEnabled);
      alert("Return date/time must be after departure date/time.");
      return;
    }

    const newExeat = {
      id: `EXT-${Math.floor(1000 + Math.random() * 9000)}`,
      studentName: studentProfile.name,
      matricNo: studentProfile.matricNo,
      roomNo: studentProfile.roomNo,
      destination: newDestination,
      reason: newReason,
      departureDate: newDepDate,
      departureTime: newDepTime,
      returnDate: newRetDate,
      returnTime: newRetTime,
      parentPhone: studentProfile.parentPhone,
      status: "Pending",
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      rejectionComment: ""
    };

    setExeats([newExeat, ...exeats]);
    playSound('success', soundEnabled);
    
    // Reset inputs
    setNewDestination('');
    setNewReason('');
    setNewDepDate('');
    setNewRetDate('');
  };

  // Warden Actions
  const handleApproveExeat = (id) => {
    setExeats(exeats.map(ex => {
      if (ex.id === id) {
        playSound('success', soundEnabled);
        return { ...ex, status: 'Approved' };
      }
      return ex;
    }));
  };

  const openRejectionModal = (id) => {
    setRejectingExeatId(id);
    setRejectionReason('');
  };

  const submitRejection = () => {
    if (!rejectionReason.trim()) {
      alert("Please provide a rejection comment.");
      return;
    }
    setExeats(exeats.map(ex => {
      if (ex.id === rejectingExeatId) {
        playSound('error', soundEnabled);
        return { ...ex, status: 'Rejected', rejectionComment: rejectionReason };
      }
      return ex;
    }));
    setRejectingExeatId(null);
  };

  // Security Scanning Simulation
  const handleScanCode = (idToScan) => {
    const id = idToScan || scanQuery;
    if (!id) return;
    
    setIsScanning(true);
    setScannedExeat(null);
    setScanMessage("Initializing scan check...");
    playSound('beep', soundEnabled);

    // Simulate 800ms laser scan delay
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
        // Update scanned view dynamically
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
        // Update scanned view dynamically
        setScannedExeat(updated);
        return updated;
      }
      return ex;
    }));
  };

  // Helper metrics for Wardens/Officers
  const totalCount = exeats.length;
  const pendingCount = exeats.filter(e => e.status === 'Pending').length;
  const approvedCount = exeats.filter(e => e.status === 'Approved').length;
  const outCount = exeats.filter(e => e.status === 'Checked Out').length;
  const checkedInCount = exeats.filter(e => e.status === 'Checked In').length;

  return (
    <div className="min-h-screen pb-20 relative">
      {/* 1. FLOATING ROLE SWITCHER */}
      <header className="sticky top-0 z-40 w-full px-4 pt-4 pb-2">
        <div className="max-w-6xl mx-auto glass-panel rounded-2xl px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600/20 p-2.5 rounded-xl border border-indigo-500/30 text-indigo-400">
              <Activity className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
                ExeatFlow
              </h1>
              <p className="text-xs text-slate-400">Residential University Leave Tracker</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Audio Indicator */}
            <button 
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2 rounded-xl border transition-all ${
                soundEnabled 
                  ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400' 
                  : 'bg-slate-800/40 border-slate-700/50 text-slate-500'
              }`}
              title={soundEnabled ? "Mute Sounds" : "Unmute Sounds"}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Selector Dropdown / Pills */}
            <div className="flex items-center bg-slate-950 p-1.5 rounded-xl border border-white/5">
              {[
                { name: 'Student', icon: User, color: 'text-sky-400' },
                { name: 'Warden', icon: Shield, color: 'text-amber-400' },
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
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold tracking-wider transition-all duration-300 ${
                      isSelected 
                        ? 'bg-slate-900 border border-white/10 text-white shadow-xl' 
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${role.color}`} />
                    <span className="hidden sm:inline">{role.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 mt-6">
        
        {/* ROLE PROFILE BANNER */}
        <div className="mb-6 flex items-center justify-between bg-slate-900/40 border border-white/5 rounded-2xl px-6 py-4 glass-light">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping"></div>
            <p className="text-sm text-slate-300">
              Active Session: <strong className="text-slate-100 font-semibold">{activeRole} Workspace</strong>
            </p>
          </div>
          <p className="text-xs text-slate-400 hidden sm:block">
            Local Time: <span className="font-mono text-indigo-300">15:28 (Campus Gateway Active)</span>
          </p>
        </div>

        {/* -------------------- 2. STUDENT VIEW -------------------- */}
        {activeRole === 'Student' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Request Form */}
            <div className="lg:col-span-5 glass-panel rounded-3xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl"></div>
              
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-indigo-500/15 rounded-lg text-indigo-400">
                  <PlusCircle className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-slate-100">Request New Exeat</h2>
              </div>

              {/* Student Profile Info */}
              <div className="mb-6 p-4 rounded-2xl bg-slate-950/60 border border-white/5 text-xs text-slate-400 space-y-2.5">
                <div className="flex justify-between">
                  <span>Student Name:</span>
                  <span className="text-slate-200 font-medium">{studentProfile.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Matric Number:</span>
                  <span className="text-slate-200 font-mono font-medium">{studentProfile.matricNo}</span>
                </div>
                <div className="flex justify-between">
                  <span>Room Allocation:</span>
                  <span className="text-slate-200 font-medium">{studentProfile.roomNo}</span>
                </div>
                <hr className="border-white/5" />
                <div className="flex justify-between items-center">
                  <span>Parent Phone:</span>
                  <input
                    type="text"
                    value={studentProfile.parentPhone}
                    onChange={(e) => setStudentProfile({ ...studentProfile, parentPhone: e.target.value })}
                    className="bg-transparent border border-white/10 rounded px-1.5 py-0.5 text-slate-200 text-right font-mono focus:border-indigo-500 focus:outline-none w-36"
                  />
                </div>
              </div>

              <form onSubmit={handleRequestExeat} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                    Destination Address
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      placeholder="e.g. Lagos Island, Lagos"
                      value={newDestination}
                      onChange={(e) => setNewDestination(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm focus:ring-1 focus:ring-indigo-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                    Detailed Reason for Leave
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <textarea
                      placeholder="Specify reason for request (e.g. medical, family occasion)"
                      rows="3"
                      value={newReason}
                      onChange={(e) => setNewReason(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm focus:ring-1 focus:ring-indigo-500 resize-none"
                      required
                    ></textarea>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                      Departure Date
                    </label>
                    <input
                      type="date"
                      value={newDepDate}
                      onChange={(e) => setNewDepDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl glass-input text-sm focus:ring-1 focus:ring-indigo-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                      Dep. Time
                    </label>
                    <input
                      type="time"
                      value={newDepTime}
                      onChange={(e) => setNewDepTime(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl glass-input text-sm focus:ring-1 focus:ring-indigo-500"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                      Intended Return Date
                    </label>
                    <input
                      type="date"
                      value={newRetDate}
                      onChange={(e) => setNewRetDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl glass-input text-sm focus:ring-1 focus:ring-indigo-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                      Return Time
                    </label>
                    <input
                      type="time"
                      value={newRetTime}
                      onChange={(e) => setNewRetTime(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl glass-input text-sm focus:ring-1 focus:ring-indigo-500"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-700 hover:from-indigo-500 hover:to-purple-600 text-white font-bold text-sm tracking-wide shadow-lg hover:shadow-indigo-500/20 active:scale-[0.98] transition-all duration-200 mt-2"
                >
                  Submit Request
                </button>
              </form>
            </div>

            {/* Right: Exeat List */}
            <div className="lg:col-span-7 glass-panel rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-sky-500/10 rounded-lg text-sky-400">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-bold text-slate-100">Leave History & Passes</h2>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-slate-900 border border-white/5 text-slate-400 font-mono">
                  {exeats.length} Records
                </span>
              </div>

              {exeats.length === 0 ? (
                <div className="text-center py-16 text-slate-500">
                  <AlertCircle className="w-12 h-12 mx-auto mb-3 text-slate-600" />
                  <p>No exeat requests recorded.</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
                  {exeats.map((ex) => {
                    const isPassAvailable = ex.status === 'Approved' || ex.status === 'Checked Out';
                    return (
                      <div key={ex.id} className="glass-card rounded-2xl p-5 relative overflow-hidden">
                        {/* Status Accents */}
                        <div className={`absolute top-0 left-0 bottom-0 w-1 ${
                          ex.status === 'Pending' ? 'bg-amber-500' :
                          ex.status === 'Approved' ? 'bg-emerald-500' :
                          ex.status === 'Checked Out' ? 'bg-indigo-500' :
                          ex.status === 'Checked In' ? 'bg-slate-500' : 'bg-rose-500'
                        }`}></div>

                        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                          <div>
                            <span className="text-xs font-mono text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20 mr-2">
                              {ex.id}
                            </span>
                            <span className="text-xs text-slate-500">{ex.createdAt}</span>
                          </div>
                          
                          {/* Badge */}
                          <span className={`text-xs px-3 py-1 rounded-full font-semibold border ${
                            ex.status === 'Pending' ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' :
                            ex.status === 'Approved' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                            ex.status === 'Checked Out' ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400' :
                            ex.status === 'Checked In' ? 'bg-slate-500/10 border-slate-500/30 text-slate-400' :
                            'bg-rose-500/10 border-rose-500/30 text-rose-400'
                          }`}>
                            {ex.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4 text-xs text-slate-300">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                            <span className="truncate"><strong>Destination:</strong> {ex.destination}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                            <span className="font-mono"><strong>Parent:</strong> {ex.parentPhone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                            <span><strong>Departure:</strong> {ex.departureDate} @ {ex.departureTime}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                            <span><strong>Return:</strong> {ex.returnDate} @ {ex.returnTime}</span>
                          </div>
                        </div>

                        <div className="bg-slate-950/40 border border-white/5 rounded-xl p-3 text-xs mb-4 text-slate-400">
                          <p><strong>Reason:</strong> {ex.reason}</p>
                          {ex.status === 'Rejected' && ex.rejectionComment && (
                            <div className="mt-2.5 p-2 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg">
                              <strong>Warden Comments:</strong> {ex.rejectionComment}
                            </div>
                          )}
                        </div>

                        {/* Interactive pass view button */}
                        {isPassAvailable && (
                          <div className="flex justify-end">
                            <button
                              onClick={() => {
                                setSelectedExeatPass(ex);
                                playSound('beep', soundEnabled);
                              }}
                              className="flex items-center gap-2 text-xs font-bold bg-white text-slate-950 px-4 py-2 rounded-xl hover:bg-slate-100 transition shadow-md active:scale-95"
                            >
                              <QrCode className="w-3.5 h-3.5 text-indigo-600" />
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

        {/* -------------------- 3. HALL WARDEN VIEW -------------------- */}
        {activeRole === 'Warden' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Warden stats strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Pending Exeats', val: pendingCount, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-500/10' },
                { label: 'Currently Checked Out', val: outCount, icon: MapPin, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
                { label: 'Safe Returns', val: checkedInCount, icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
                { label: 'Total Logs', val: totalCount, icon: FileText, color: 'text-slate-400', bg: 'bg-slate-800/40' }
              ].map((stat, i) => (
                <div key={i} className="glass-panel rounded-2xl p-4 flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} shrink-0`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-100 font-mono">{stat.val}</p>
                    <p className="text-xs text-slate-400">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Main Warden Dashboard */}
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400">
                    <Clock className="w-5 h-5 animate-pulse" />
                  </div>
                  <h2 className="text-lg font-bold text-slate-100 font-semibold">Pending Approval Queue</h2>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-slate-950 border border-white/5 text-amber-400 font-bold font-mono">
                  {pendingCount} Pending Action
                </span>
              </div>

              {pendingCount === 0 ? (
                <div className="text-center py-20 text-slate-500">
                  <CheckCircle2 className="w-14 h-14 mx-auto mb-4 text-emerald-500/45 animate-bounce-slow" />
                  <h3 className="text-slate-300 font-bold mb-1">Queue Completely Clear</h3>
                  <p className="text-sm">All student leaves and exeat logs have been processed.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {exeats.filter(ex => ex.status === 'Pending').map((ex) => (
                    <div key={ex.id} className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col lg:flex-row items-stretch justify-between gap-5 relative">
                      
                      <div className="space-y-3 flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                            {ex.id}
                          </span>
                          <h3 className="text-sm font-bold text-slate-200">{ex.studentName}</h3>
                          <span className="text-xs text-slate-500 font-mono">{ex.matricNo} ({ex.roomNo})</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-300">
                          <div><strong>To:</strong> {ex.destination}</div>
                          <div><strong>Parent Phone:</strong> <span className="font-mono">{ex.parentPhone}</span></div>
                          <div><strong>Departure:</strong> {ex.departureDate} at {ex.departureTime}</div>
                          <div><strong>Expected Return:</strong> {ex.returnDate} at {ex.returnTime}</div>
                        </div>

                        <div className="bg-slate-950/50 p-3 rounded-xl border border-white/5 text-xs text-slate-400">
                          <strong>Reason:</strong> {ex.reason}
                        </div>
                      </div>

                      {/* Warden Action Buttons */}
                      <div className="flex lg:flex-col items-center justify-end gap-3 shrink-0 border-t lg:border-t-0 lg:border-l border-white/5 pt-4 lg:pt-0 lg:pl-5">
                        <button
                          onClick={() => handleApproveExeat(ex.id)}
                          className="flex-1 lg:w-32 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs tracking-wider transition-all"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => openRejectionModal(ex.id)}
                          className="flex-1 lg:w-32 py-2.5 px-4 rounded-xl bg-rose-600/10 hover:bg-rose-600 border border-rose-500/30 hover:border-transparent active:scale-95 text-rose-400 hover:text-white font-bold text-xs tracking-wider transition-all"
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

        {/* -------------------- 4. SECURITY OFFICER VIEW -------------------- */}
        {activeRole === 'Security' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
            
            {/* Left Scanner Input Panel */}
            <div className="lg:col-span-5 glass-panel rounded-3xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-28 h-28 bg-emerald-500/5 rounded-full blur-3xl"></div>
              
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-emerald-500/15 rounded-lg text-emerald-400">
                  <QrCode className="w-5 h-5 animate-pulse" />
                </div>
                <h2 className="text-lg font-bold text-slate-100">Scan Exeat QR Pass</h2>
              </div>

              {/* QR Scan Simulation box */}
              <div className="mb-6 p-4 rounded-2xl bg-slate-950/80 border border-white/5 text-center flex flex-col items-center justify-center relative min-h-[200px]">
                {isScanning ? (
                  <div className="space-y-4">
                    <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="text-xs font-mono text-indigo-400 tracking-wider uppercase animate-pulse">
                      Retrieving database records...
                    </p>
                  </div>
                ) : scannedExeat ? (
                  <div className="space-y-3 w-full">
                    <div className="inline-flex p-2 bg-emerald-500/10 rounded-full text-emerald-400 mb-1 border border-emerald-500/25">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-200">Scan Match Successful</h3>
                    <p className="text-xs text-slate-400 font-mono">ID: {scannedExeat.id}</p>
                    <button 
                      onClick={() => {
                        setScannedExeat(null);
                        setScanQuery('');
                      }}
                      className="text-xs text-indigo-400 hover:text-indigo-300 font-medium underline"
                    >
                      Scan Another
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4 w-full py-4">
                    <QrCode className="w-12 h-12 mx-auto text-slate-600 animate-pulse-slow" />
                    <p className="text-xs text-slate-400 max-w-[200px] mx-auto leading-relaxed">
                      Enter an Exeat ID below or click one of the mock passes on the right to scan immediately.
                    </p>
                  </div>
                )}
              </div>

              {/* Manual Input */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                    Enter Exeat ID (e.g. EXT-4029)
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      placeholder="e.g. EXT-4029"
                      value={scanQuery}
                      onChange={(e) => setScanQuery(e.target.value.toUpperCase())}
                      className="w-full pl-10 pr-24 py-3 rounded-xl glass-input text-sm font-mono tracking-wider"
                      onKeyDown={(e) => e.key === 'Enter' && handleScanCode()}
                    />
                    <button
                      onClick={() => handleScanCode()}
                      disabled={isScanning || !scanQuery}
                      className="absolute right-2 top-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 px-4 py-1.5 rounded-lg text-xs font-bold text-white transition-all shadow-md"
                    >
                      Scan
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

            {/* Right Results & Active Simulation */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Scan Results visualization */}
              {scannedExeat ? (
                <div className="glass-panel rounded-3xl p-6 relative overflow-hidden border-2 border-indigo-500/30">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl"></div>
                  
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
                    <h3 className="font-bold text-slate-200 text-base">Leave Clearance Result</h3>
                    <span className={`text-xs px-3 py-1 rounded-full font-bold border ${
                      scannedExeat.status === 'Approved' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 animate-pulse' :
                      scannedExeat.status === 'Checked Out' ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400' :
                      scannedExeat.status === 'Checked In' ? 'bg-slate-500/10 border-slate-500/30 text-slate-400' :
                      scannedExeat.status === 'Pending' ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' :
                      'bg-rose-500/10 border-rose-500/30 text-rose-400'
                    }`}>
                      {scannedExeat.status}
                    </span>
                  </div>

                  {/* Student profile mockup */}
                  <div className="flex flex-col md:flex-row items-center gap-6 mb-5 p-4 rounded-2xl bg-slate-950/60 border border-white/5">
                    {/* Simulated avatar */}
                    <div className="w-20 h-20 rounded-full bg-slate-800 border-2 border-indigo-500/40 overflow-hidden flex items-center justify-center text-slate-400 shrink-0">
                      <User className="w-10 h-10" />
                    </div>
                    
                    <div className="space-y-1.5 text-center md:text-left flex-1">
                      <h4 className="text-lg font-bold text-slate-100">{scannedExeat.studentName}</h4>
                      <div className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-1 text-xs font-mono text-slate-400">
                        <span>Matric: {scannedExeat.matricNo}</span>
                        <span>Hostel: {scannedExeat.roomNo}</span>
                      </div>
                      <p className="text-xs text-indigo-400 font-mono">Parent Phone: {scannedExeat.parentPhone}</p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs text-slate-300 mb-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-slate-500 block">Departure Window</span>
                        <strong className="text-slate-200">{scannedExeat.departureDate} @ {scannedExeat.departureTime}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Expected Return</span>
                        <strong className="text-slate-200">{scannedExeat.returnDate} @ {scannedExeat.returnTime}</strong>
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Destination Address</span>
                      <strong className="text-slate-200">{scannedExeat.destination}</strong>
                    </div>
                    <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5 text-slate-400">
                      <span className="text-slate-500 block mb-0.5 font-semibold">Exeat Reason</span>
                      {scannedExeat.reason}
                    </div>
                  </div>

                  {/* CLEARANCE ACTIONS */}
                  <div className="border-t border-white/5 pt-4">
                    {scannedExeat.status === 'Approved' && (
                      <div>
                        <div className="mb-4 flex items-center gap-2 text-emerald-400 text-xs font-medium">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>Student is approved to depart. Verify ID and tap below to log exit.</span>
                        </div>
                        <button
                          onClick={() => handleSecurityCheckOut(scannedExeat.id)}
                          className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-sm tracking-wide transition shadow-lg shadow-emerald-600/10"
                        >
                          Check Out Ward & Dispatch SMS
                        </button>
                      </div>
                    )}

                    {scannedExeat.status === 'Checked Out' && (
                      <div>
                        <div className="mb-4 flex items-center gap-2 text-indigo-400 text-xs font-medium">
                          <Info className="w-4 h-4 shrink-0 animate-bounce" />
                          <span>Ward is currently off campus. Log return to finalize records.</span>
                        </div>
                        <button
                          onClick={() => handleSecurityCheckIn(scannedExeat.id)}
                          className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-bold text-sm tracking-wide transition shadow-lg shadow-indigo-600/10"
                        >
                          Check In Ward & Dispatch SMS
                        </button>
                      </div>
                    )}

                    {scannedExeat.status === 'Checked In' && (
                      <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 text-slate-400 text-xs flex items-center gap-3">
                        <CheckCircle2 className="w-6 h-6 text-slate-500 shrink-0" />
                        <div>
                          <strong className="text-slate-200 block mb-0.5">Exeat Already Complete</strong>
                          This record has been safely checked in. The student is accounted for on campus.
                        </div>
                      </div>
                    )}

                    {scannedExeat.status === 'Pending' && (
                      <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs flex items-center gap-3">
                        <AlertCircle className="w-6 h-6 shrink-0" />
                        <div>
                          <strong className="font-bold block mb-0.5">Clearance Denied (Pending Approval)</strong>
                          This exeat request has not been approved by the Hall Warden yet.
                        </div>
                      </div>
                    )}

                    {scannedExeat.status === 'Rejected' && (
                      <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-3">
                        <XCircle className="w-6 h-6 shrink-0" />
                        <div>
                          <strong className="font-bold block mb-0.5">Clearance Blocked (Rejected)</strong>
                          This exeat request was officially rejected by the Hall Warden.
                          {scannedExeat.rejectionComment && (
                            <span className="block mt-1 italic text-slate-400">"{scannedExeat.rejectionComment}"</span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              ) : (
                <div className="glass-panel rounded-3xl p-8 text-center text-slate-500 py-16">
                  <Search className="w-12 h-12 mx-auto mb-3 text-slate-600" />
                  <h3 className="text-slate-300 font-bold mb-1">Terminal Standby</h3>
                  <p className="text-xs max-w-sm mx-auto leading-relaxed">
                    Awaiting scan inputs. Select one of the quick mock barcode triggers below to simulate a live QR scan.
                  </p>
                </div>
              )}

              {/* QUICK SCAN TRIGGERS */}
              <div className="glass-panel rounded-3xl p-6">
                <h3 className="text-sm font-bold text-slate-200 mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  Quick Scan Simulator Panel (Warden Approved/Active)
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {exeats.map((ex) => (
                    <button
                      key={ex.id}
                      onClick={() => handleScanCode(ex.id)}
                      className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/60 border border-white/5 text-left text-xs hover:border-indigo-500/35 hover:bg-indigo-500/5 transition group"
                    >
                      <div>
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="font-mono font-bold text-indigo-400">{ex.id}</span>
                          <span className="text-slate-400 truncate max-w-[120px] font-medium">{ex.studentName}</span>
                        </div>
                        <span className="text-slate-500 block truncate max-w-[200px]">{ex.destination}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 shrink-0 ml-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                          ex.status === 'Approved' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                          ex.status === 'Checked Out' ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' :
                          ex.status === 'Checked In' ? 'bg-slate-500/10 border-slate-500/20 text-slate-500' :
                          ex.status === 'Pending' ? 'bg-amber-500/10 border-amber-500/20 text-amber-500' :
                          'bg-rose-500/10 border-rose-500/20 text-rose-400'
                        }`}>
                          {ex.status}
                        </span>
                        <Maximize2 className="w-3 h-3 text-slate-600 group-hover:text-indigo-400 transition" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* -------------------- 5. QR CODE PASS MODAL (STUDENT) -------------------- */}
      {selectedExeatPass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-sm glass-panel rounded-3xl p-6 relative overflow-hidden border border-white/10 shadow-2xl animate-scaleIn">
            
            {/* Header / Dismiss */}
            <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-3">
              <h3 className="font-bold text-slate-100 text-base flex items-center gap-2">
                <QrCode className="w-4 h-4 text-indigo-400 animate-pulse" />
                Active Leave Pass
              </h3>
              <button
                onClick={() => setSelectedExeatPass(null)}
                className="p-1 rounded-lg bg-slate-900 border border-white/10 text-slate-400 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* University Title Card */}
            <div className="text-center mb-5">
              <h4 className="font-bold text-sm text-slate-200 uppercase tracking-widest">State Residential University</h4>
              <p className="text-[10px] text-indigo-400 tracking-wider font-mono">SECURITY CLEARANCE GATEPASS</p>
            </div>

            {/* QR Rendering */}
            <div className="flex justify-center mb-6">
              <QRCodeMock value={selectedExeatPass.id} />
            </div>

            {/* Pass details */}
            <div className="space-y-3 text-xs bg-slate-950/80 p-4 rounded-2xl border border-white/5 font-mono mb-4 text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-500">Pass ID:</span>
                <span className="text-indigo-400 font-bold">{selectedExeatPass.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Student:</span>
                <span className="text-slate-200">{selectedExeatPass.studentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Matric:</span>
                <span className="text-slate-200">{selectedExeatPass.matricNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status:</span>
                <span className="text-emerald-400 font-semibold">{selectedExeatPass.status}</span>
              </div>
              <hr className="border-white/5" />
              <div>
                <span className="text-slate-500 block mb-1">Cleared For:</span>
                <span className="text-slate-200 block text-xs">{selectedExeatPass.destination}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <span className="text-slate-500 block text-[10px]">Depart:</span>
                  <span className="text-slate-300 text-[11px]">{selectedExeatPass.departureDate}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Return:</span>
                  <span className="text-slate-300 text-[11px]">{selectedExeatPass.returnDate}</span>
                </div>
              </div>
            </div>

            <div className="text-center text-[10px] text-slate-500 bg-slate-950 p-2.5 rounded-xl border border-white/5 leading-normal">
              Present this code at the Main Campus Gate. Security will scan to authorize departure and check-in return.
            </div>

          </div>
        </div>
      )}

      {/* -------------------- 6. WARDEN REJECTION COMMENT MODAL -------------------- */}
      {rejectingExeatId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-md glass-panel rounded-3xl p-6 relative border border-white/10 shadow-2xl">
            
            <h3 className="font-bold text-slate-100 text-base mb-4 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-rose-500" />
              Provide Rejection Comments
            </h3>

            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Please enter the reason for rejecting Exeat request <strong className="text-indigo-400 font-mono font-bold">{rejectingExeatId}</strong>. This feedback will be displayed to the student.
            </p>

            <textarea
              className="w-full p-4 rounded-xl glass-input text-xs mb-4 focus:ring-1 focus:ring-indigo-500 resize-none font-sans"
              placeholder="e.g. Incomplete documentation / Invalid departure timing allocation"
              rows="4"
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

      {/* -------------------- 7. SMS SIMULATOR FLOATING TOASTS -------------------- */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4 max-w-md w-full px-4 sm:px-0">
        {toasts.map((toast) => (
          <div 
            key={toast.id}
            className="w-full bg-slate-900 border border-indigo-500/40 rounded-2xl sms-toast-glow text-slate-100 flex flex-col overflow-hidden animate-slideIn"
          >
            {/* Header mimicking mobile banner notification */}
            <div className="bg-indigo-600 px-4 py-2 flex items-center justify-between text-[11px] font-bold tracking-wider text-indigo-100">
              <span className="flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 fill-indigo-200 text-indigo-600 shrink-0" />
                SIMULATED SMS ALERTS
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
            
            {/* Message Body */}
            <div className="p-4 text-xs font-mono leading-relaxed bg-slate-950/95 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/15 shrink-0 mt-0.5">
                <Phone className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 block">Sent to Parent: {toast.phone}</span>
                <p className="text-slate-200">{toast.message}</p>
              </div>
            </div>
            
            {/* Mobile Footer Decorator */}
            <div className="h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500"></div>
          </div>
        ))}
      </div>

    </div>
  );
}
