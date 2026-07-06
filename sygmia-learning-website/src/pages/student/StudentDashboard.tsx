import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, FileText, Video, User, TrendingUp, CheckCircle2, Rocket, Trophy, ArrowRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";

export function StudentDashboard() {
  const { user } = useAuthStore();
  const [stats, setStats] = useState<any>({
    activeProject: null,
    monthlyAttendance: [],
    notifications: [],
    upcomingSession: null,
    progress: 0,
    attendance: 0,
    assignments: 0,
    projects: 0, // Keeping key as projects for compatibility
  });

  const [loading, setLoading] = useState(false);

  const fetchStats = async () => {
    try {
      const res = await api.get('/student/dashboard-stats');
      setStats(res.data);
    } catch (err) {
      console.error('Failed to fetch dashboard stats', err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleMarkAttendance = async () => {
    setLoading(true);
    try {
      await api.post('/student/attendance');
      await fetchStats(); // Refresh stats to show new attendance
    } catch (err) {
      console.error('Failed to mark attendance', err);
    } finally {
      setLoading(false);
    }
  };

  const { activeProject, monthlyAttendance, notifications, upcomingSession } = stats;

  // Generate last 10 days for attendance row
  const currentDays = Array.from({ length: 10 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (9 - i));
    const dayStr = d.toLocaleDateString('en-US', { weekday: 'narrow' });
    const dateNum = d.getDate();
    // find in stats.monthlyAttendance
    const record = stats.monthlyAttendance?.find((a: any) => new Date(a.date).toDateString() === d.toDateString());
    return {
      day: dayStr,
      date: dateNum,
      status: record ? (record.status === 'PRESENT' ? 'Present' : 'Absent') : 'None'
    };
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 pb-10 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Good Morning {user?.firstName || 'Student'}</h1>
          <p className="text-slate-500 mt-2 text-lg">Here is an overview of your progress.</p>
        </div>
        
        {/* Overall Progress Widget */}
        <Card className="border border-slate-200 shadow-sm rounded-xl overflow-hidden min-w-[240px]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-12 w-12 rounded-lg bg-emerald-50 text-emerald-500 flex items-center justify-center">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Overall Progress</p>
              <h3 className="text-3xl font-extrabold text-slate-900">{stats.progress}%</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 3 Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        
        {/* Attendance */}
        <Card className="border border-slate-200 shadow-sm rounded-xl hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">
                <CalendarIcon className="w-5 h-5" />
              </div>
              <Badge variant="secondary" className="bg-blue-50 text-blue-600 border-none font-semibold text-xs">This Month</Badge>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Attendance</p>
              <h3 className="text-3xl font-extrabold text-slate-900">{stats.attendance}%</h3>
            </div>
            <div className="w-full bg-slate-100 h-2 mt-4 rounded-full overflow-hidden">
              <div className="bg-[#0275d8] h-full rounded-full" style={{ width: `${stats.attendance}%` }}></div>
            </div>
          </CardContent>
        </Card>

        {/* Courses Enrolled */}
        <Card className="border border-slate-200 shadow-sm rounded-xl hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <Badge variant="secondary" className="bg-emerald-50 text-emerald-600 border-none font-semibold text-xs">Active</Badge>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Courses Enrolled</p>
              <h3 className="text-3xl font-extrabold text-slate-900">{stats.coursesEnrolled || 0}</h3>
            </div>
            <div className="w-full bg-slate-100 h-2 mt-4 rounded-full overflow-hidden">
              <div className="bg-[#00a86b] h-full rounded-full" style={{ width: `${stats.progress || 0}%` }}></div>
            </div>
          </CardContent>
        </Card>

        {/* Next Goal */}
        <Card className="border border-slate-200 shadow-sm rounded-xl hover:shadow-md transition-shadow bg-gradient-to-br from-indigo-600 to-blue-700 text-white border-none">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <Badge variant="outline" className="border-white/30 text-white">Next Goal</Badge>
            </div>
            <div>
              <p className="text-sm font-medium text-white/80 mb-1">Continue Learning</p>
              <h3 className="text-xl font-extrabold mb-4 line-clamp-1">{activeProject?.title || "Enrolled Course"}</h3>
            </div>
            <Link to="/student/courses">
              <Button size="sm" variant="secondary" className="w-full font-bold">Resume</Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Project Card */}
          <Card className="overflow-hidden border-blue-200 border shadow-sm rounded-xl">
            <div className="flex flex-col md:flex-row h-full">
              {/* Image side */}
              <div className="md:w-5/12 bg-slate-900 relative">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop" 
                  alt="Dashboard Preview" 
                  className="object-cover h-full w-full opacity-70"
                />
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-sky-500 hover:bg-sky-600 rounded-sm font-semibold text-white px-3 py-1">In Progress</Badge>
                </div>
              </div>

              {/* Content side */}
              <div className="p-6 md:w-7/12 flex flex-col justify-between">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">{activeProject?.title || "Gym Management"}</h2>
                    <p className="text-slate-500 font-medium text-sm mt-1">{activeProject?.description || "Full Stack React & Node.js Application"}</p>
                  </div>
                  <div className="text-right shrink-0 ml-4">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Mentor</p>
                    <p className="font-bold text-slate-900">{activeProject?.mentor || "Pritam"}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="text-xs text-slate-500 font-medium mb-1">Tasks Completed</p>
                    <p className="text-2xl font-black text-slate-900">
                      {activeProject?.tasksCompleted || 18} <span className="text-slate-400 text-lg font-bold">/ {activeProject?.totalTasks || 30}</span>
                    </p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="text-xs text-slate-500 font-medium mb-1">Completion Rate</p>
                    <p className="text-2xl font-black text-slate-900">{activeProject?.completionRate || 70}%</p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-end mb-2">
                    <p className="font-bold text-slate-900 text-sm">Project Milestone</p>
                    <p className="text-blue-600 font-bold text-sm">{activeProject?.completionRate || 70}% Done</p>
                  </div>
                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                    <div className="bg-[#0b5cba] h-full rounded-full" style={{ width: `${activeProject?.completionRate || 70}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Session Block */}
          <div className="bg-emerald-50 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between border border-emerald-100">
            <div className="flex items-center gap-6">
              <div className="bg-[#00a86b] text-white rounded-xl py-3 px-4 text-center min-w-[70px] shadow-sm">
                <p className="text-[10px] font-bold uppercase tracking-wider mb-1">{upcomingSession ? new Date(upcomingSession.date).toLocaleString('default', { month: 'short' }) : 'OCT'}</p>
                <p className="text-2xl font-black leading-none">{upcomingSession ? new Date(upcomingSession.date).getDate() : '24'}</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{upcomingSession?.title || "Advanced React Session"}</h3>
                <div className="flex items-center text-slate-600 gap-5 text-sm font-medium">
                  <span className="flex items-center gap-1.5"><CalendarIcon className="w-4 h-4" /> {upcomingSession?.time || "11:00 AM - 12:30 PM"}</span>
                  <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> Mentor: {upcomingSession?.mentorName || "Pritam"}</span>
                </div>
              </div>
            </div>
            <Button className="mt-6 sm:mt-0 bg-[#00a86b] hover:bg-[#008f5a] text-white font-bold px-6 py-6 rounded-xl shadow-sm">
              <Video className="w-5 h-5 mr-2" /> Join Google Meet
            </Button>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          
          {/* Monthly Attendance */}
          <Card className="border-blue-200 border shadow-sm rounded-xl">
            <CardContent className="p-5">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-bold text-xl leading-tight text-slate-900">Monthly<br/>Attendance</h3>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleMarkAttendance} 
                    disabled={loading}
                    className="mt-2 h-7 text-xs bg-indigo-50 text-indigo-700 hover:bg-indigo-100 hover:text-indigo-800 border-none"
                  >
                    Check In Today
                  </Button>
                </div>
                <Link to="/student/attendance" className="text-sky-500 font-medium text-sm text-right leading-tight hover:text-sky-600">View<br/>History</Link>
              </div>
              
              <div className="grid grid-cols-10 gap-y-3 gap-x-1 text-center mb-6">
                {currentDays.map((day, i) => (
                  <div key={`header-${i}`} className="text-xs font-bold text-slate-400">{day.day}</div>
                ))}
                
                {currentDays.map((item, i) => (
                  <div key={`day-${i}`} className="flex flex-col items-center justify-center gap-1">
                    <div className={`w-8 h-8 flex items-center justify-center rounded-lg font-bold text-sm ${item.status === 'Present' ? 'bg-emerald-50 text-emerald-600' : item.status === 'Absent' ? 'bg-red-50 text-red-500' : 'text-slate-700'}`}>
                      {item.date}
                    </div>
                    {item.status !== 'None' && (
                      <div className={`w-1.5 h-1.5 rounded-full ${item.status === 'Present' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-4 text-xs font-medium text-slate-500 border-t border-slate-100 pt-4">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Present</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500"></span> Absent</span>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
