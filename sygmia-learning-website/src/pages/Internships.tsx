import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Building2, Code2, Users, Briefcase, ChevronRight, CheckCircle2 } from "lucide-react";

export function Internships() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [enquireInternship, setEnquireInternship] = useState("");

  const internships = [
    {
      title: "Frontend Engineering Intern",
      duration: "8 Weeks",
      stipend: "Performance Based",
      openings: 15,
      description: "Work on our core learning management system. Build complex UI components and optimize performance.",
      techStack: ["React", "TypeScript", "Tailwind CSS", "Zustand"],
      mentor: "Senior SDE @ Amazon",
    },
    {
      title: "Backend Engineering Intern",
      duration: "12 Weeks",
      stipend: "Performance Based",
      openings: 10,
      description: "Design and implement scalable APIs for our mobile application backend.",
      techStack: ["Node.js", "Express", "PostgreSQL", "Docker"],
      mentor: "Lead Engineer @ Practo",
    },
    {
      title: "AI/ML Intern",
      duration: "8 Weeks",
      stipend: "Performance Based",
      openings: 5,
      description: "Develop personalized learning paths using LLMs and vector databases.",
      techStack: ["Python", "OpenAI", "LangChain", "Pinecone"],
      mentor: "AI Researcher @ Microsoft",
    }
  ];

  const benefits = [
    { title: "Real Production Code", description: "Your code will actually be deployed to production and used by real users.", icon: <Code2 className="w-6 h-6 text-indigo-600" /> },
    { title: "Agency Experience", description: "Work in a fast-paced agency environment with daily standups and sprint planning.", icon: <Building2 className="w-6 h-6 text-indigo-600" /> },
    { title: "Expert Mentorship", description: "Get regular code reviews and architectural guidance from senior engineers.", icon: <Users className="w-6 h-6 text-indigo-600" /> },
    { title: "Placement Support", description: "Outstanding interns receive Pre-Placement Offers (PPOs) or direct referrals.", icon: <Briefcase className="w-6 h-6 text-indigo-600" /> },
  ];

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Application submitted for: ${enquireInternship}`);
    setIsDialogOpen(false);
  };

  const openApply = (role: string) => {
    setEnquireInternship(role);
    setIsDialogOpen(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-indigo-900 text-white py-24 relative overflow-hidden">
        {/* Real image background */}
        <div className="absolute inset-0 bg-indigo-950/80 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Internships at Sygmia"
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-80"
        />
        <div className="container mx-auto px-4 md:px-6 relative z-20 text-center max-w-4xl">
          <Badge className="bg-indigo-500/20 text-indigo-200 border-indigo-400 mb-6 px-3 py-1 text-sm font-medium">Live Agency Experience</Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">Don't just learn. <span className="text-indigo-400">Build.</span></h1>
          <p className="text-lg md:text-xl text-indigo-100/90 mb-10 leading-relaxed max-w-2xl mx-auto">
            Join our exclusive internship program. Work on real products, collaborate with a team of developers, and get mentored by industry veterans.
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why our Internship Program?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">We bridge the gap between academic learning and industry expectations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, i) => (
              <Card key={i} className="border-t-4 border-t-indigo-500 hover:shadow-lg transition-all duration-300 bg-white flex flex-col group translate-y-0 hover:-translate-y-2">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                    {benefit.icon}
                  </div>
                  <CardTitle className="text-xl group-hover:text-indigo-600 transition-colors">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Open Roles</h2>
              <p className="text-slate-600">Select a role that matches your career aspirations.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {internships.map((internship, i) => (
              <Card key={i} className="border-t-4 border-t-indigo-500 hover:shadow-lg transition-shadow bg-white flex flex-col h-full group">
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-4 mb-4">
                     <div>
                       <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 mb-3 hover:bg-green-100">
                         {internship.openings} Openings
                       </Badge>
                       <h3 className="font-bold text-xl leading-tight text-slate-900 group-hover:text-indigo-600 transition-colors">{internship.title}</h3>
                     </div>
                     <span className="text-sm font-medium text-slate-500 whitespace-nowrap bg-slate-100 px-2 py-1 rounded-md">{internship.duration}</span>
                  </div>
                  
                  <p className="text-sm font-medium text-indigo-600 mb-4 bg-indigo-50 inline-block px-3 py-1 rounded-full self-start">Mentor: {internship.mentor}</p>
                  
                  <p className="text-sm text-slate-600 mb-6 flex-1">{internship.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-3">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {internship.techStack.map((tech) => (
                         <Badge key={tech} variant="secondary" className="bg-slate-100 text-slate-700 hover:bg-slate-200">{tech}</Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-auto pt-6 border-t border-slate-100">
                    <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-base h-12" onClick={() => openApply(internship.title)}>
                      Apply for this Role <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">The Process</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">How we select and train our interns.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center mx-auto mb-6 text-2xl font-bold">1</div>
              <h3 className="text-xl font-bold mb-3">Application Review</h3>
              <p className="text-slate-400">Submit your portfolio and Github profile. We look for passion and basic coding skills.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center mx-auto mb-6 text-2xl font-bold">2</div>
              <h3 className="text-xl font-bold mb-3">Technical Interview</h3>
              <p className="text-slate-400">A short 30-minute discussion to understand your problem-solving approach.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center mx-auto mb-6 text-2xl font-bold">3</div>
              <h3 className="text-xl font-bold mb-3">Onboarding</h3>
              <p className="text-slate-400">Get assigned to a product team, meet your mentor, and start pushing code.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Apply Modal */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-xl">Apply for Internship</DialogTitle>
            <DialogDescription>
              Role: <strong className="text-indigo-600">{enquireInternship}</strong>
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleApply} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="John Doe" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="john@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="portfolio">Portfolio / Github URL</Label>
              <Input id="portfolio" type="url" placeholder="https://github.com/johndoe" required />
            </div>
            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700">Submit Application</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
