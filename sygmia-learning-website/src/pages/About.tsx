import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Target, Shield, BookOpen, Lightbulb, Zap, Rocket, Heart } from "lucide-react";

export function About() {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="relative py-28 mb-16 text-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 bg-slate-950/85 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="About Us Background" 
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        
        <div className="relative z-20 max-w-4xl mx-auto px-4">
          <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-500/30 mb-6 px-4 py-1.5 text-sm font-medium">Our Story</Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">Redefining Tech Education</h1>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
            We are on a mission to transform tech education by bridging the gap between academic learning and industry expectations. Our live internships and project-based courses ensure you are job-ready from day one.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-6xl space-y-24">
        
        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border-t-4 border-t-indigo-500 hover:shadow-xl transition-all duration-300 bg-white group hover:-translate-y-1">
             <CardContent className="p-10 text-center flex flex-col items-center">
               <div className="w-20 h-20 rounded-2xl bg-indigo-50 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                 <Target className="w-10 h-10 text-indigo-600" />
               </div>
               <h3 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-indigo-600 transition-colors">Our Mission</h3>
               <p className="text-slate-600 leading-relaxed text-lg">To build the next generation of top-tier software engineers through hands-on, practical experience in a simulated agency environment.</p>
             </CardContent>
          </Card>
          <Card className="border-t-4 border-t-purple-500 hover:shadow-xl transition-all duration-300 bg-white group hover:-translate-y-1">
             <CardContent className="p-10 text-center flex flex-col items-center">
               <div className="w-20 h-20 rounded-2xl bg-purple-50 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                 <Shield className="w-10 h-10 text-purple-600" />
               </div>
               <h3 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-purple-600 transition-colors">Our Vision</h3>
               <p className="text-slate-600 leading-relaxed text-lg">A world where every student has access to production-level experience before their first full-time job.</p>
             </CardContent>
          </Card>
        </div>

        {/* Why We Started (Split Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
          <div className="p-10 md:p-16">
            <h2 className="text-3xl font-extrabold mb-6 text-slate-900">Why We Started</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Traditional computer science degrees focus heavily on theory. We noticed that graduates struggle to build scalable, full-stack applications in a real work environment. 
              <br/><br/>
              Sygmia Academy was built by senior engineers to solve this exact problem by introducing live internships embedded within the learning curriculum. We don't just teach code, we teach software engineering.
            </p>
            <div className="grid grid-cols-2 gap-6">
               <div className="flex flex-col gap-2 p-4 bg-slate-50 rounded-xl border border-slate-100">
                 <Users className="w-8 h-8 text-indigo-600 mb-2" />
                 <span className="font-bold text-3xl text-slate-900">5000+</span>
                 <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Students Taught</span>
               </div>
               <div className="flex flex-col gap-2 p-4 bg-slate-50 rounded-xl border border-slate-100">
                 <BookOpen className="w-8 h-8 text-indigo-600 mb-2" />
                 <span className="font-bold text-3xl text-slate-900">100+</span>
                 <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Hiring Partners</span>
               </div>
            </div>
          </div>
          <div className="h-full min-h-[400px] relative">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="absolute inset-0 w-full h-full object-cover" alt="Students collaborating" />
          </div>
        </div>

        {/* Core Values */}
        <div>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Our Core Values</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">The principles that guide everything we do at Sygmia Academy.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Zap className="w-6 h-6 text-yellow-500" />, title: "Action Over Theory", desc: "We believe the best way to learn is by doing. Less slides, more code." },
              { icon: <Rocket className="w-6 h-6 text-red-500" />, title: "Push Boundaries", desc: "We constantly update our curriculum to match the bleeding edge of tech." },
              { icon: <Users className="w-6 h-6 text-blue-500" />, title: "Community First", desc: "We foster an environment of peer learning and mentorship." },
              { icon: <Heart className="w-6 h-6 text-pink-500" />, title: "Student Success", desc: "Your success is our success. We don't stop until you're placed." }
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold mb-3 text-slate-900">{value.title}</h4>
                <p className="text-slate-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
