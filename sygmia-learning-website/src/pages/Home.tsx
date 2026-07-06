import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Star, CheckCircle2, ChevronRight, ChevronLeft, Building2, GraduationCap, FileCode, Users, Layout, Globe, Code2, Database, Shield, ClipboardList, Settings, Award, Briefcase } from "lucide-react";

export function Home() {
  const navigate = useNavigate();
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans">

      {/* 1. Hero Section (Dark Theme) */}
      <section className="bg-slate-950 text-white pt-24 pb-32 px-4 md:px-6 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <Badge variant="outline" className="border-indigo-500/50 text-indigo-300 bg-indigo-500/10 px-4 py-1.5 text-sm rounded-full">
              <Star className="w-4 h-4 mr-2 fill-indigo-400 text-indigo-400" />
              Industry-Oriented Training & Internship Programs
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Learn. Build. Innovate.<br />
              Get <span className="text-indigo-400">Industry Ready.</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-lg leading-relaxed">
              Hands-on training, real-world projects and expert mentorship to kickstart your career in Tech & Digital.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="h-14 px-8 text-base bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-600/20" onClick={() => navigate('/internships')}>
                Join Internship Program <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-base border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 bg-transparent" onClick={() => navigate('/courses')}>
                Explore Courses <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-slate-800 mt-8">
              <div className="flex items-center gap-2 text-sm text-slate-400"><FileCode className="w-4 h-4 text-indigo-400" /> Live Projects</div>
              <div className="flex items-center gap-2 text-sm text-slate-400"><Users className="w-4 h-4 text-indigo-400" /> Expert Mentors</div>
              <div className="flex items-center gap-2 text-sm text-slate-400"><Award className="w-4 h-4 text-indigo-400" /> Internship Certificate</div>
              <div className="flex items-center gap-2 text-sm text-slate-400"><Building2 className="w-4 h-4 text-indigo-400" /> Placement Support</div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            {/* Abstract Graphic Mockup */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/50 to-purple-900/50 rounded-3xl transform rotate-3 scale-105"></div>
            <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl h-[500px] flex flex-col items-center justify-center overflow-hidden">
              {/* Mock Dashboard UI elements floating */}
              <div className="absolute top-8 right-8 bg-slate-800 border border-slate-700 p-4 rounded-xl shadow-xl w-48 rotate-6">
                <p className="text-xs text-slate-400 mb-1">Overall Progress</p>
                <div className="text-2xl font-bold text-white mb-2">75%</div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden"><div className="w-3/4 h-full bg-indigo-500"></div></div>
              </div>

              <div className="absolute bottom-16 left-8 bg-white text-slate-900 p-4 rounded-xl shadow-xl w-56 -rotate-3 z-20">
                <p className="text-xs font-semibold mb-2 flex justify-between"><span>Attendance</span> <span className="text-emerald-500">85%</span></p>
                <div className="grid grid-cols-7 gap-1 text-[8px] text-center mb-2 font-medium">
                  <div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div>
                  <div className="text-slate-300">29</div><div className="text-slate-300">30</div><div className="bg-emerald-100 text-emerald-700 rounded-sm">1</div><div className="bg-emerald-100 text-emerald-700 rounded-sm">2</div><div className="bg-red-100 text-red-700 rounded-sm">3</div><div className="bg-emerald-100 text-emerald-700 rounded-sm">4</div><div>5</div>
                </div>
              </div>

              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Student coding" className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay" />

              {/* Technologies Floating Bar */}
              <div className="absolute bottom-0 inset-x-0 bg-slate-950/90 backdrop-blur border-t border-slate-800 p-4 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-medium">Technologies You'll Learn</span>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded bg-orange-500/20 flex items-center justify-center text-orange-500"><Code2 className="w-4 h-4" /></div>
                  <div className="w-8 h-8 rounded bg-blue-500/20 flex items-center justify-center text-blue-500"><Layout className="w-4 h-4" /></div>
                  <div className="w-8 h-8 rounded bg-yellow-500/20 flex items-center justify-center text-yellow-500"><Database className="w-4 h-4" /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Features Section (White) */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            <div className="text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-4"><Award className="w-8 h-8 text-blue-600" /></div>
              <h3 className="font-bold text-slate-900 mb-2">Real World Projects</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Work on industry-level projects and build your portfolio.</p>
            </div>
            <div className="text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mb-4"><CheckCircle2 className="w-8 h-8 text-emerald-600" /></div>
              <h3 className="font-bold text-slate-900 mb-2">Expert Mentorship</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Learn from experienced professionals and get personal guidance.</p>
            </div>
            <div className="text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mb-4"><Shield className="w-8 h-8 text-indigo-600" /></div>
              <h3 className="font-bold text-slate-900 mb-2">Internship Certificate</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Earn recognized internship certificate to boost your career.</p>
            </div>
            <div className="text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-orange-50 flex items-center justify-center mb-4"><ClipboardList className="w-8 h-8 text-orange-600" /></div>
              <h3 className="font-bold text-slate-900 mb-2">Placement Assistance</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Get resume building, interview prep and 100% placement support.</p>
            </div>
            <div className="text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-rose-50 flex items-center justify-center mb-4"><Settings className="w-8 h-8 text-rose-600" /></div>
              <h3 className="font-bold text-slate-900 mb-2">Flexible Learning</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Weekend & weekday batches with online & offline options.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Popular Courses */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <p className="text-indigo-600 font-semibold tracking-widest text-sm uppercase mb-2">Popular Courses</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Courses Designed for Your Future</h2>
              <p className="text-slate-600 max-w-2xl">Choose a program that matches your passion and build in-demand skills.</p>
            </div>
            <Button variant="outline" className="hidden md:flex border-indigo-200 text-indigo-700 bg-indigo-50 hover:bg-indigo-100 mt-6 md:mt-0" onClick={() => navigate('/courses')}>
              View All Courses
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Web Dev */}
            <Card className="border-t-4 border-t-blue-500 hover:shadow-lg transition-shadow bg-white flex flex-col">
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center"><Code2 className="w-6 h-6 text-blue-500" /></div>
                  <h3 className="font-bold text-lg leading-tight">Web Development</h3>
                </div>
                <ul className="space-y-3 mb-8 text-sm text-slate-600 flex-1">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> HTML, CSS, JavaScript</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> React.JS & Next.js</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> Node.js & Express</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> MongoDB & SQL</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> Git & GitHub</li>
                </ul>
                <div className="flex gap-2 mb-6">
                  <Badge variant="secondary" className="bg-blue-50 text-blue-700">3 Months</Badge>
                  <Badge variant="secondary" className="bg-slate-100 text-slate-700 truncate">Beginner to Advanced</Badge>
                </div>
                <Button variant="outline" className="w-full text-blue-600 border-blue-200 hover:bg-blue-50" onClick={() => navigate('/courses/fs-web')}>Know More &rarr;</Button>
              </CardContent>
            </Card>

            {/* Card 2: Digital Marketing */}
            <Card className="border-t-4 border-t-emerald-500 hover:shadow-lg transition-shadow bg-white flex flex-col">
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-emerald-50 flex items-center justify-center"><Globe className="w-6 h-6 text-emerald-500" /></div>
                  <h3 className="font-bold text-lg leading-tight">Digital Marketing</h3>
                </div>
                <ul className="space-y-3 mb-8 text-sm text-slate-600 flex-1">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> SEO & Website Optimization</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> Google Ads & Analytics</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> Social Media Marketing</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> Email Marketing</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> Content Strategy</li>
                </ul>
                <div className="flex gap-2 mb-6">
                  <Badge variant="secondary" className="bg-emerald-50 text-emerald-700">3 Months</Badge>
                  <Badge variant="secondary" className="bg-slate-100 text-slate-700">Practical Training</Badge>
                </div>
                <Button variant="outline" className="w-full text-emerald-600 border-emerald-200 hover:bg-emerald-50" onClick={() => navigate('/courses')}>Know More &rarr;</Button>
              </CardContent>
            </Card>

            {/* Card 3: AI Basics */}
            <Card className="border-t-4 border-t-purple-500 hover:shadow-lg transition-shadow bg-white flex flex-col">
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-purple-50 flex items-center justify-center"><Database className="w-6 h-6 text-purple-500" /></div>
                  <h3 className="font-bold text-lg leading-tight">AI Basics</h3>
                </div>
                <ul className="space-y-3 mb-8 text-sm text-slate-600 flex-1">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> Prompt Engineering</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> ChatGPT & Claude</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> Gemini & Copilot</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> AI Tools & Automation</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> AI for Productivity</li>
                </ul>
                <div className="flex gap-2 mb-6">
                  <Badge variant="secondary" className="bg-purple-50 text-purple-700">2 Months</Badge>
                  <Badge variant="secondary" className="bg-slate-100 text-slate-700">Beginner Friendly</Badge>
                </div>
                <Button variant="outline" className="w-full text-purple-600 border-purple-200 hover:bg-purple-50" onClick={() => navigate('/courses')}>Know More &rarr;</Button>
              </CardContent>
            </Card>

            {/* Card 4: Internship */}
            <Card className="border-t-4 border-t-orange-500 hover:shadow-lg transition-shadow bg-white flex flex-col">
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-orange-50 flex items-center justify-center"><Briefcase className="w-6 h-6 text-orange-500" /></div>
                  <h3 className="font-bold text-lg leading-tight">Internship Program</h3>
                </div>
                <ul className="space-y-3 mb-8 text-sm text-slate-600 flex-1">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> Real World Projects</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> Live Mentorship</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> GitHub Portfolio</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> Code Reviews</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> Certificate + LOR</li>
                </ul>
                <div className="flex gap-2 mb-6">
                  <Badge variant="secondary" className="bg-orange-50 text-orange-700">3 Months</Badge>
                  <Badge variant="secondary" className="bg-slate-100 text-slate-700">Hands-on Experience</Badge>
                </div>
                <Button variant="outline" className="w-full text-orange-600 border-orange-200 hover:bg-orange-50" onClick={() => navigate('/internships')}>Know More &rarr;</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Internship Program / Projects */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <p className="text-indigo-600 font-semibold tracking-widest text-sm uppercase mb-2">Internship Program</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Work on Real World Projects</h2>
              <p className="text-slate-600 max-w-2xl">Get hands-on experience by working on industry-grade projects under the guidance of our expert mentors.</p>
            </div>
            <Button variant="outline" className="hidden md:flex border-indigo-200 text-indigo-700 bg-indigo-50 hover:bg-indigo-100 mt-6 md:mt-0" onClick={() => navigate('/internships')}>
              View All Projects
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="overflow-hidden border-none shadow-md bg-slate-50 group hover:-translate-y-1 transition-transform">
              <div className="h-40 bg-slate-200 relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="E-commerce" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2">E-Commerce Website</h3>
                <p className="text-sm text-slate-600 mb-4 line-clamp-3">Full-stack e-commerce platform with admin panel and payment gateway integration.</p>
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200 text-xs">Web Development</Badge>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-none shadow-md bg-slate-50 group hover:-translate-y-1 transition-transform">
              <div className="h-40 bg-slate-200 relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Gym Management" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2">Gym Management System</h3>
                <p className="text-sm text-slate-600 mb-4 line-clamp-3">Manage members, trainers, workouts, plans and attendance in a single system.</p>
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200 text-xs">Web Application</Badge>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-none shadow-md bg-slate-50 group hover:-translate-y-1 transition-transform">
              <div className="h-40 bg-slate-200 relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Hospital Management" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2">Hospital Management</h3>
                <p className="text-sm text-slate-600 mb-4 line-clamp-3">Patient management, appointments, billing, reports and inventory management system.</p>
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200 text-xs">Web Application</Badge>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-none shadow-md bg-slate-50 group hover:-translate-y-1 transition-transform">
              <div className="h-40 bg-slate-200 relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Restaurant Ordering" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2">Restaurant Ordering System</h3>
                <p className="text-sm text-slate-600 mb-4 line-clamp-3">WhatsApp ordering, menu management and order tracking system.</p>
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200 text-xs">Web Application</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 5. Stats Banner */}
      <section className="py-12 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-[#0a0f1c] rounded-3xl py-10 px-8 text-white shadow-xl">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-4 text-left md:divide-x divide-slate-800/50">
              <div className="flex items-center gap-4 pl-0">
                <GraduationCap className="w-10 h-10 text-indigo-400 stroke-1" />
                <div>
                  <div className="text-3xl font-bold mb-1">500+</div>
                  <div className="text-xs text-slate-400 font-medium tracking-wide">Students Trained</div>
                </div>
              </div>
              <div className="flex items-center gap-4 md:pl-8">
                <Briefcase className="w-10 h-10 text-indigo-400 stroke-1" />
                <div>
                  <div className="text-3xl font-bold mb-1">50+</div>
                  <div className="text-xs text-slate-400 font-medium tracking-wide">Live Projects</div>
                </div>
              </div>
              <div className="flex items-center gap-4 md:pl-8">
                <Users className="w-10 h-10 text-indigo-400 stroke-1" />
                <div>
                  <div className="text-3xl font-bold mb-1">15+</div>
                  <div className="text-xs text-slate-400 font-medium tracking-wide">Expert Mentors</div>
                </div>
              </div>
              <div className="flex items-center gap-4 md:pl-8">
                <Building2 className="w-10 h-10 text-indigo-400 stroke-1" />
                <div>
                  <div className="text-3xl font-bold mb-1">20+</div>
                  <div className="text-xs text-slate-400 font-medium tracking-wide">Hiring Partners</div>
                </div>
              </div>
              <div className="flex items-center gap-4 md:pl-8">
                <Award className="w-10 h-10 text-indigo-400 stroke-1" />
                <div>
                  <div className="text-3xl font-bold mb-1">95%</div>
                  <div className="text-xs text-slate-400 font-medium tracking-wide">Placement Assistance</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Success Stories */}
      <section id="success-stories" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <p className="text-indigo-600 font-semibold tracking-widest text-sm uppercase mb-2">Success Stories</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Students, Our Pride</h2>
            </div>
            <Button variant="outline" className="hidden md:flex border-indigo-200 text-indigo-700 bg-white hover:bg-indigo-50 mt-6 md:mt-0 px-6 py-2 rounded-lg">
              View All Stories
            </Button>
          </div>

          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(calc(-50% - 12px)); }
            }
            .animate-marquee {
              animation: marquee 30s linear infinite;
            }
            .animate-marquee:hover {
              animation-play-state: paused;
            }
          `}</style>

          <div className="overflow-hidden relative w-full pt-4 pb-8">
            <div className="absolute inset-y-0 left-0 w-8 md:w-24 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-8 md:w-24 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none"></div>

            <div className="flex gap-6 w-max animate-marquee">
              {/* Review 1 */}
              <Card className="w-[300px] md:w-[340px] shrink-0 border border-slate-200 shadow-none rounded-2xl bg-white overflow-hidden hover:border-indigo-100 hover:shadow-md transition-all">
                <CardContent className="p-5 flex gap-4 h-full">
                  <div className="w-20 h-28 shrink-0 rounded-xl overflow-hidden bg-slate-200">
                    <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=200&fit=crop" alt="Rahul" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-between">
                    <p className="text-[13px] text-slate-600 leading-relaxed">The internship program helped me build real-world projects and get placed as a Frontend Developer.</p>
                    <div className="mt-4">
                      <h4 className="font-bold text-sm text-slate-900">- Rahul Sharma</h4>
                      <p className="text-[11px] text-slate-500 font-medium">Frontend Developer at Infosys</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Review 2 */}
              <Card className="w-[300px] md:w-[340px] shrink-0 border border-slate-200 shadow-none rounded-2xl bg-white overflow-hidden hover:border-indigo-100 hover:shadow-md transition-all">
                <CardContent className="p-5 flex gap-4 h-full">
                  <div className="w-20 h-28 shrink-0 rounded-xl overflow-hidden bg-slate-200">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=200&fit=crop" alt="Priya" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-between">
                    <p className="text-[13px] text-slate-600 leading-relaxed">Digital Marketing course was practical and interactive. I started freelancing during the course.</p>
                    <div className="mt-4">
                      <h4 className="font-bold text-sm text-slate-900">- Priya Das</h4>
                      <p className="text-[11px] text-slate-500 font-medium">Digital Marketing Executive</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Review 3 */}
              <Card className="w-[300px] md:w-[340px] shrink-0 border border-slate-200 shadow-none rounded-2xl bg-white overflow-hidden hover:border-indigo-100 hover:shadow-md transition-all">
                <CardContent className="p-5 flex gap-4 h-full">
                  <div className="w-20 h-28 shrink-0 rounded-xl overflow-hidden bg-slate-200">
                    <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=200&fit=crop" alt="Ankit" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-between">
                    <p className="text-[13px] text-slate-600 leading-relaxed">Great mentors, amazing support and real learning experience. Highly recommended!</p>
                    <div className="mt-4">
                      <h4 className="font-bold text-sm text-slate-900">- Ankit Verma</h4>
                      <p className="text-[11px] text-slate-500 font-medium">Full Stack Developer</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Review 4 */}
              <Card className="w-[300px] md:w-[340px] shrink-0 border border-slate-200 shadow-none rounded-2xl bg-white overflow-hidden hover:border-indigo-100 hover:shadow-md transition-all">
                <CardContent className="p-5 flex gap-4 h-full">
                  <div className="w-20 h-28 shrink-0 rounded-xl overflow-hidden bg-slate-200">
                    <img src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=200&fit=crop" alt="Neha" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-between">
                    <p className="text-[13px] text-slate-600 leading-relaxed">I built confidence, skills and portfolio through live projects and internship.</p>
                    <div className="mt-4">
                      <h4 className="font-bold text-sm text-slate-900">- Neha Gupta</h4>
                      <p className="text-[11px] text-slate-500 font-medium">UI/UX Designer</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* DUPLICATE FOR CONTINUOUS SCROLL */}
              {/* Review 1 */}
              <Card className="w-[300px] md:w-[340px] shrink-0 border border-slate-200 shadow-none rounded-2xl bg-white overflow-hidden hover:border-indigo-100 hover:shadow-md transition-all">
                <CardContent className="p-5 flex gap-4 h-full">
                  <div className="w-20 h-28 shrink-0 rounded-xl overflow-hidden bg-slate-200">
                    <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=200&fit=crop" alt="Rahul" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-between">
                    <p className="text-[13px] text-slate-600 leading-relaxed">The internship program helped me build real-world projects and get placed as a Frontend Developer.</p>
                    <div className="mt-4">
                      <h4 className="font-bold text-sm text-slate-900">- Rahul Sharma</h4>
                      <p className="text-[11px] text-slate-500 font-medium">Frontend Developer at Infosys</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Review 2 */}
              <Card className="w-[300px] md:w-[340px] shrink-0 border border-slate-200 shadow-none rounded-2xl bg-white overflow-hidden hover:border-indigo-100 hover:shadow-md transition-all">
                <CardContent className="p-5 flex gap-4 h-full">
                  <div className="w-20 h-28 shrink-0 rounded-xl overflow-hidden bg-slate-200">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=200&fit=crop" alt="Priya" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-between">
                    <p className="text-[13px] text-slate-600 leading-relaxed">Digital Marketing course was practical and interactive. I started freelancing during the course.</p>
                    <div className="mt-4">
                      <h4 className="font-bold text-sm text-slate-900">- Priya Das</h4>
                      <p className="text-[11px] text-slate-500 font-medium">Digital Marketing Executive</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Review 3 */}
              <Card className="w-[300px] md:w-[340px] shrink-0 border border-slate-200 shadow-none rounded-2xl bg-white overflow-hidden hover:border-indigo-100 hover:shadow-md transition-all">
                <CardContent className="p-5 flex gap-4 h-full">
                  <div className="w-20 h-28 shrink-0 rounded-xl overflow-hidden bg-slate-200">
                    <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=200&fit=crop" alt="Ankit" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-between">
                    <p className="text-[13px] text-slate-600 leading-relaxed">Great mentors, amazing support and real learning experience. Highly recommended!</p>
                    <div className="mt-4">
                      <h4 className="font-bold text-sm text-slate-900">- Ankit Verma</h4>
                      <p className="text-[11px] text-slate-500 font-medium">Full Stack Developer</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Review 4 */}
              <Card className="w-[300px] md:w-[340px] shrink-0 border border-slate-200 shadow-none rounded-2xl bg-white overflow-hidden hover:border-indigo-100 hover:shadow-md transition-all">
                <CardContent className="p-5 flex gap-4 h-full">
                  <div className="w-20 h-28 shrink-0 rounded-xl overflow-hidden bg-slate-200">
                    <img src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=200&fit=crop" alt="Neha" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-between">
                    <p className="text-[13px] text-slate-600 leading-relaxed">I built confidence, skills and portfolio through live projects and internship.</p>
                    <div className="mt-4">
                      <h4 className="font-bold text-sm text-slate-900">- Neha Gupta</h4>
                      <p className="text-[11px] text-slate-500 font-medium">UI/UX Designer</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA Banner */}
      <section className="bg-slate-50 py-16">
         <div className="container mx-auto px-4 md:px-6">
           <div className="bg-gradient-to-r from-indigo-700 to-purple-700 rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl">
             <div className="absolute right-0 bottom-0 opacity-10">
               {/* Decorative dots pattern */}
               <svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">
                 <defs>
                   <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
                     <circle cx="2" cy="2" r="2" fill="white" />
                   </pattern>
                 </defs>
                 <rect width="100%" height="100%" fill="url(#dots)" />
               </svg>
             </div>
             <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
               <div className="text-white max-w-xl">
                 <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
                 <p className="text-indigo-100 text-lg">Join our internship program and take the first step towards your dream career.</p>
               </div>
               <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                 <Button size="lg" className="bg-white text-indigo-700 hover:bg-slate-50 font-bold px-8 h-12" onClick={() => navigate('/apply')}>Apply Now</Button>
                 <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-indigo-700 font-bold px-8 h-12" onClick={() => navigate('/contact')}>Book a Free Counselling</Button>
               </div>
             </div>
           </div>
         </div>
      </section>

    </div>
  );
}
