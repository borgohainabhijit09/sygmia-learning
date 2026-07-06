import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, CalendarCheck, CheckSquare, Rocket, CreditCard, Bell, HelpCircle, LogOut, Menu, Search, User, BookOpen } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button, buttonVariants } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function StudentLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else if (user?.role === 'ADMIN') {
      navigate('/admin');
    }
  }, [isAuthenticated, user, navigate]);

  if (!isAuthenticated) return null;

  const navItems = [
    { name: "Dashboard", href: "/student", icon: LayoutDashboard },
    { name: "Attendance", href: "/student/attendance", icon: CalendarCheck },
    { name: "Courses", href: "/student/courses", icon: BookOpen },
    { name: "Fees", href: "/student/fees", icon: CreditCard },
    { name: "Profile", href: "/student/profile", icon: User },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Sidebar overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm md:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 flex flex-col border-r bg-white h-screen 
        transform transition-transform duration-300 ease-in-out md:sticky md:top-0 md:translate-x-0 md:flex
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex h-16 items-center px-6 border-b">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-slate-900 flex items-center justify-center shadow-md shadow-slate-900/20">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-slate-900 leading-tight">Sygmia</span>
              <span className="text-lg font-bold tracking-tight text-slate-900 leading-tight">Academy</span>
              <span className="text-[10px] uppercase text-slate-500 font-semibold leading-tight mt-0.5">Student Portal</span>
            </div>
          </Link>
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href || (item.href !== "/student" && location.pathname.startsWith(item.href));
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  isActive 
                    ? "bg-[#3abff8] text-white shadow-md shadow-[#3abff8]/30" 
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <item.icon className={`h-5 w-5 ${isActive ? "text-white" : "text-slate-500"}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={() => { logout(); navigate('/'); }}
            className={cn(buttonVariants({ variant: "outline" }), "w-full justify-start text-slate-600")}
          >
            <LogOut className="mr-2 h-4 w-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-4 md:px-6 shadow-sm">
          <div className="flex items-center md:hidden gap-4">
            <Button variant="ghost" size="icon" className="-ml-2" onClick={() => setSidebarOpen(true)}>
              <Menu className="h-6 w-6 text-slate-600" />
            </Button>
            <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold">S</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 flex-1 ml-4 md:ml-0">
            <div className="relative w-full max-w-sm hidden md:block">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search resources..."
                className="w-full h-10 pl-10 pr-4 bg-slate-100 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#3abff8]/50"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative text-slate-600 hover:bg-slate-100 rounded-full">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500"></span>
            </Button>

            <Button variant="ghost" size="icon" className="text-slate-600 hover:bg-slate-100 rounded-full hidden sm:flex">
              <HelpCircle className="h-5 w-5" />
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost" }), "h-10 px-2 rounded-full hover:bg-slate-100 gap-3")}>
                <div className="hidden sm:flex flex-col items-end">
                  <span className="text-sm font-bold text-slate-900 leading-none">{user?.firstName} {user?.lastName}</span>
                  <span className="text-[10px] text-slate-500 font-medium">Premium Learner</span>
                </div>
                <Avatar className="h-9 w-9 border border-slate-200">
                  <AvatarImage src="https://i.pravatar.cc/150?u=student" alt="Student" />
                  <AvatarFallback className="bg-[#3abff8] text-white font-medium">
                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user?.firstName} {user?.lastName}</p>
                    <p className="text-xs leading-none text-slate-500">{user?.email || 'email@example.com'}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate('/student/profile')}>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => { logout(); navigate('/login'); }}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
