import { useState } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, PlayCircle, FileText, Users, Award, Star, Clock, Briefcase } from "lucide-react";

export function CourseDetails() {
  const { id } = useParams();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // In a real application, fetch course data based on the ID.
  // Using static data for the "fs-web" course as an example.
  const course = {
    title: "Full Stack Web Development",
    subtitle: "Master the MERN stack and build production-ready applications.",
    duration: "6 Months",
    mode: "Live Online",
    level: "Beginner to Advanced",
    rating: "4.8/5",
    reviews: 1240,
    price: "₹24,999",
    discount: "₹29,999",
    description: "This comprehensive bootcamp takes you from HTML basics to advanced backend architecture. You'll learn React, Node.js, Express, MongoDB, and AWS deployment. The course is entirely project-based, ensuring you have a strong portfolio by the time you graduate.",
    whatYouWillLearn: [
      "Build responsive, accessible web applications from scratch.",
      "Master React 18, Hooks, Context, and state management.",
      "Design and implement RESTful APIs using Node.js and Express.",
      "Architect scalable databases using MongoDB and Mongoose.",
      "Implement secure authentication with JWT and OAuth.",
      "Deploy full-stack applications to AWS and Vercel."
    ],
    curriculum: [
      { module: "Module 1: Frontend Fundamentals", topics: ["HTML5 & CSS3", "JavaScript ES6+", "DOM Manipulation", "Tailwind CSS"], duration: "4 Weeks" },
      { module: "Module 2: Advanced React & State", topics: ["React Hooks", "Redux Toolkit", "React Router", "API Integration"], duration: "6 Weeks" },
      { module: "Module 3: Backend & APIs", topics: ["Node.js Basics", "Express framework", "REST APIs", "Error Handling"], duration: "5 Weeks" },
      { module: "Module 4: Databases & Auth", topics: ["MongoDB & Mongoose", "Data Modeling", "JWT Authentication", "Security"], duration: "5 Weeks" },
      { module: "Module 5: Capstone Project", topics: ["Project Planning", "Full Stack Integration", "Testing", "AWS Deployment"], duration: "4 Weeks" },
    ],
    mentors: [
      { name: "Rahul Sharma", role: "Senior SDE @ Amazon", image: "https://i.pravatar.cc/150?img=11" },
      { name: "Priya Patel", role: "Tech Lead @ Google", image: "https://i.pravatar.cc/150?img=5" }
    ],
    projects: [
      { title: "E-Commerce Platform", tech: "MERN Stack, Stripe, Redux" },
      { title: "Real-time Chat App", tech: "React, Socket.io, Node.js" },
      { title: "Task Management Board", tech: "React, Express, MongoDB" }
    ]
  };

  const handleEnquire = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Enquiry submitted successfully for: ${course.title}`);
    setIsDialogOpen(false);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-2">
              <Badge className="bg-indigo-600 mb-6 hover:bg-indigo-700 text-sm py-1 px-3">Bestseller</Badge>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">{course.title}</h1>
              <p className="text-xl text-slate-300 mb-8 max-w-2xl">{course.subtitle}</p>
              
              <div className="flex flex-wrap gap-6 mb-8 text-slate-300 text-sm">
                <div className="flex items-center gap-2"><Clock className="w-5 h-5 text-indigo-400" /> {course.duration}</div>
                <div className="flex items-center gap-2"><Briefcase className="w-5 h-5 text-indigo-400" /> {course.mode}</div>
                <div className="flex items-center gap-2"><Award className="w-5 h-5 text-indigo-400" /> {course.level}</div>
                <div className="flex items-center gap-2"><Star className="w-5 h-5 text-yellow-400" /> {course.rating} ({course.reviews} reviews)</div>
              </div>

              <div className="flex gap-4">
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 h-14 px-8 text-lg" onClick={() => setIsDialogOpen(true)}>Enquire Now</Button>
                <Button size="lg" variant="outline" className="border-slate-600 text-white hover:bg-slate-800 h-14 px-8 text-lg bg-transparent">Download Syllabus</Button>
              </div>
            </div>
            
            {/* Pricing Card on Desktop */}
            <div className="hidden lg:block">
              <Card className="bg-slate-800 border-slate-700 text-white shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl text-white">Course Fees</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <span className="text-slate-400 line-through text-lg">{course.discount}</span>
                    <div className="text-4xl font-bold text-white">{course.price}</div>
                    <p className="text-sm text-green-400 mt-2">Special discount applied!</p>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-300 mb-6">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-400" /> Live Interactive Classes</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-400" /> 1-on-1 Mentorship</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-400" /> 3 Industry Projects</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-400" /> 100% Placement Assistance</li>
                  </ul>
                  <Button className="w-full bg-white text-slate-900 hover:bg-slate-200 h-12" onClick={() => setIsDialogOpen(true)}>Enroll Now</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              
              {/* About */}
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">About the Course</h2>
                <p className="text-slate-600 leading-relaxed text-lg">{course.description}</p>
              </div>

              {/* What You'll Learn */}
              <div className="bg-indigo-50/50 rounded-2xl p-8 border border-indigo-100">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">What You'll Learn</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {course.whatYouWillLearn.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-indigo-600 mt-0.5 shrink-0" />
                      <span className="text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Curriculum */}
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Curriculum</h2>
                <Accordion type="single" collapsible className="w-full border rounded-xl overflow-hidden shadow-sm">
                  {course.curriculum.map((mod, i) => (
                    <AccordionItem value={`item-${i}`} key={i} className="border-b last:border-0 px-2">
                      <AccordionTrigger className="hover:no-underline py-5 px-4 text-left">
                        <div className="flex flex-col md:flex-row md:items-center justify-between w-full gap-2">
                          <span className="text-lg font-semibold text-slate-900">{mod.module}</span>
                          <Badge variant="secondary" className="w-fit">{mod.duration}</Badge>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-4 pb-5 pt-0">
                        <ul className="space-y-3">
                          {mod.topics.map((topic, j) => (
                            <li key={j} className="flex items-center gap-3 text-slate-600 border-b last:border-0 pb-3 last:pb-0">
                              <PlayCircle className="w-4 h-4 text-indigo-400" />
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              {/* Projects */}
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Projects You Will Build</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {course.projects.map((proj, i) => (
                    <Card key={i} className="shadow-sm border-slate-200">
                      <CardHeader className="pb-3">
                        <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center mb-4">
                          <FileText className="w-5 h-5 text-indigo-600" />
                        </div>
                        <CardTitle className="text-xl">{proj.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-slate-500 font-medium">{proj.tech}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Mentors */}
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Your Mentors</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {course.mentors.map((mentor, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 rounded-xl border bg-slate-50">
                      <img src={mentor.image} alt={mentor.name} className="w-16 h-16 rounded-full object-cover" />
                      <div>
                        <h4 className="font-bold text-slate-900 text-lg">{mentor.name}</h4>
                        <p className="text-slate-500 text-sm">{mentor.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Sidebar (Mobile Pricing) */}
            <div className="lg:hidden space-y-6">
               <Card className="bg-slate-50 border-slate-200 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-900">Course Fees</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <span className="text-slate-500 line-through text-lg">{course.discount}</span>
                    <div className="text-4xl font-bold text-slate-900">{course.price}</div>
                  </div>
                  <Button className="w-full bg-indigo-600 hover:bg-indigo-700 h-12" onClick={() => setIsDialogOpen(true)}>Enroll Now</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Enquire Now Modal */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-xl">Enquire Now</DialogTitle>
            <DialogDescription>
              Submit your details to get more information about the <strong className="text-indigo-600">{course.title}</strong> course.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEnquire} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Rahul Sharma" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="+91 9876543210" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address (Optional)</Label>
              <Input id="email" type="email" placeholder="rahul@example.com" />
            </div>
            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700">Submit Enquiry</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
