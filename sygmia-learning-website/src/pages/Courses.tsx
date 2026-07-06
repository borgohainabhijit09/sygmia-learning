import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Search, Code2, Database, Globe, Filter, CheckCircle2 } from "lucide-react";

export function Courses() {
  const navigate = useNavigate();
  const [enquireCourse, setEnquireCourse] = useState<string>("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>("popular");

  const courses = [
    {
      id: "fs-web",
      title: "Full Stack Web Development",
      duration: "6 Months",
      level: "Beginner to Advanced",
      description: "Master MERN stack and build production-ready applications with modern workflows.",
      projects: ["E-commerce App", "Social Media Clone", "Portfolio"],
      skills: ["React", "Node.js", "MongoDB", "Express", "TypeScript"],
      price: "₹24,999",
      discount: "₹29,999",
      certificate: "Advanced Certificate",
      category: "Web Development",
      icon: <Globe className="h-6 w-6 text-blue-500" />
    },
    {
      id: "ai-prompt",
      title: "AI & Prompt Engineering",
      duration: "3 Months",
      level: "Intermediate",
      description: "Learn to build AI-powered applications, master LLM prompting, and deploy models.",
      projects: ["AI Code Assistant", "Automated CRM", "Content Generator"],
      skills: ["OpenAI", "LangChain", "Python", "Prompting", "Vector DBs"],
      price: "₹14,999",
      discount: "₹19,999",
      certificate: "Specialization Certificate",
      category: "Artificial Intelligence",
      icon: <Code2 className="h-6 w-6 text-purple-500" />
    },
    {
      id: "backend-dev",
      title: "Backend Development Architecture",
      duration: "4 Months",
      level: "Intermediate to Advanced",
      description: "Design scalable APIs, master database optimization, and deploy to AWS.",
      projects: ["Microservices API", "Real-time Chat Backend", "Inventory DB"],
      skills: ["Node.js", "PostgreSQL", "Docker", "AWS", "Redis"],
      price: "₹18,999",
      discount: "₹24,999",
      certificate: "Advanced Certificate",
      category: "Backend Development",
      icon: <Database className="h-6 w-6 text-slate-700" />
    },
    {
      id: "ui-ux",
      title: "UI/UX Design Mastery",
      duration: "3 Months",
      level: "Beginner",
      description: "Learn Figma, design systems, user research, and build stunning interfaces.",
      projects: ["Fintech App Design", "SaaS Dashboard", "E-commerce Redesign"],
      skills: ["Figma", "Wireframing", "Prototyping", "User Research"],
      price: "₹12,999",
      discount: "₹15,999",
      certificate: "Professional Certificate",
      category: "UI/UX Design",
      icon: <CheckCircle2 className="h-6 w-6 text-pink-500" />
    }
  ];

  const handleEnquire = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to the CRM backend
    alert(`Enquiry submitted successfully for: ${enquireCourse}`);
    setIsDialogOpen(false);
  };

  const openEnquiry = (courseName: string) => {
    setEnquireCourse(courseName);
    setIsDialogOpen(true);
  };

  const handleCategoryChange = (category: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, category]);
    } else {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    }
  };

  const handleLevelChange = (level: string, checked: boolean) => {
    if (checked) {
      setSelectedLevels([...selectedLevels, level]);
    } else {
      setSelectedLevels(selectedLevels.filter(l => l !== level));
    }
  };

  let filteredCourses = courses
    .filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.description.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter(c => selectedCategories.length === 0 || selectedCategories.includes(c.category))
    .filter(c => selectedLevels.length === 0 || selectedLevels.some(l => c.level.toLowerCase().includes(l.toLowerCase())));

  if (sortBy === "price-low") {
    filteredCourses.sort((a, b) => parseInt(a.price.replace(/\D/g, "")) - parseInt(b.price.replace(/\D/g, "")));
  } else if (sortBy === "price-high") {
    filteredCourses.sort((a, b) => parseInt(b.price.replace(/\D/g, "")) - parseInt(a.price.replace(/\D/g, "")));
  } else if (sortBy === "newest") {
    // Just reverse as a dummy newest
    filteredCourses = [...filteredCourses].reverse();
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-10">
      {/* Page Header */}
      <div className="relative py-24 mb-10 text-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 bg-slate-900/90 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Courses Background" 
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        
        <div className="relative z-20 max-w-3xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">Professional Course Catalog</h1>
          <p className="text-slate-300 text-lg md:text-xl">Discover industry-aligned programs designed to accelerate your tech career. Learn from experts, build real projects.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-1/4 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-6">
              <Filter className="h-5 w-5 text-indigo-600" />
              <h3 className="font-semibold text-lg text-slate-900">Filters</h3>
            </div>
            
            <div className="mb-6 relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input 
                placeholder="Search courses..." 
                className="pl-9" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-slate-900 mb-3">Category</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="cat-web" checked={selectedCategories.includes('Web Development')} onCheckedChange={(c) => handleCategoryChange('Web Development', !!c)} />
                    <Label htmlFor="cat-web" className="text-slate-600 cursor-pointer">Web Development</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="cat-ai" checked={selectedCategories.includes('Artificial Intelligence')} onCheckedChange={(c) => handleCategoryChange('Artificial Intelligence', !!c)} />
                    <Label htmlFor="cat-ai" className="text-slate-600 cursor-pointer">Artificial Intelligence</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="cat-data" checked={selectedCategories.includes('Backend Development')} onCheckedChange={(c) => handleCategoryChange('Backend Development', !!c)} />
                    <Label htmlFor="cat-data" className="text-slate-600 cursor-pointer">Backend Development</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="cat-design" checked={selectedCategories.includes('UI/UX Design')} onCheckedChange={(c) => handleCategoryChange('UI/UX Design', !!c)} />
                    <Label htmlFor="cat-design" className="text-slate-600 cursor-pointer">UI/UX Design</Label>
                  </div>
                </div>
              </div>

              <div className="h-px bg-slate-100"></div>

              <div>
                <h4 className="font-medium text-slate-900 mb-3">Level</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="lvl-beg" checked={selectedLevels.includes('Beginner')} onCheckedChange={(c) => handleLevelChange('Beginner', !!c)} />
                    <Label htmlFor="lvl-beg" className="text-slate-600 cursor-pointer">Beginner</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="lvl-int" checked={selectedLevels.includes('Intermediate')} onCheckedChange={(c) => handleLevelChange('Intermediate', !!c)} />
                    <Label htmlFor="lvl-int" className="text-slate-600 cursor-pointer">Intermediate</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="lvl-adv" checked={selectedLevels.includes('Advanced')} onCheckedChange={(c) => handleLevelChange('Advanced', !!c)} />
                    <Label htmlFor="lvl-adv" className="text-slate-600 cursor-pointer">Advanced</Label>
                  </div>
                </div>
              </div>

              <div className="h-px bg-slate-100"></div>

              <div>
                <h4 className="font-medium text-slate-900 mb-3">Sort By</h4>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <Button 
              className="w-full mt-6 bg-slate-900 text-white hover:bg-slate-800"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategories([]);
                setSelectedLevels([]);
                setSortBy("popular");
              }}
            >
              Clear Filters
            </Button>
          </div>
        </aside>

        {/* Course Grid */}
        <div className="w-full lg:w-3/4">
          <div className="mb-6 flex justify-between items-center text-sm text-slate-500">
            <p>Showing {filteredCourses.length} courses</p>
          </div>

          <div 
            key={searchQuery + selectedCategories.join() + selectedLevels.join() + sortBy} 
            className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
          >
            {filteredCourses.map((course) => (
              <Card key={course.id} className="border-t-4 border-t-indigo-500 hover:shadow-lg transition-shadow bg-white flex flex-col h-full group">
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-slate-50 flex items-center justify-center shrink-0">
                      {course.icon}
                    </div>
                    <div className="cursor-pointer" onClick={() => navigate(`/courses/${course.id}`)}>
                       <h3 className="font-bold text-lg leading-tight text-slate-900 group-hover:text-indigo-600 transition-colors">{course.title}</h3>
                       <p className="text-sm text-slate-500 mt-1">{course.category}</p>
                    </div>
                  </div>
                  
                  <p className="text-sm text-slate-600 mb-6 flex-1">{course.description}</p>
                  
                  <ul className="space-y-3 mb-6 text-sm text-slate-600">
                    {course.skills.slice(0, 4).map((skill, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> {skill}
                      </li>
                    ))}
                    {course.skills.length > 4 && (
                       <li className="flex items-start gap-2 text-xs text-slate-500 font-medium pt-1">
                         + {course.skills.length - 4} more skills
                       </li>
                    )}
                  </ul>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    <Badge variant="secondary" className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100">{course.duration}</Badge>
                    <Badge variant="secondary" className="bg-slate-100 text-slate-700 hover:bg-slate-200">{course.level}</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-100">
                    <div>
                      <p className="text-xl font-bold text-slate-900">{course.price}</p>
                      <p className="text-xs text-slate-400 line-through mt-0.5">{course.discount}</p>
                    </div>
                    <Button variant="outline" className="text-indigo-600 border-indigo-200 hover:bg-indigo-50" onClick={() => openEnquiry(course.title)}>Enquire Now &rarr;</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredCourses.length === 0 && (
            <div className="text-center py-20 bg-white rounded-xl border border-slate-200">
              <p className="text-slate-500 mb-4">No courses match your selected filters.</p>
              <Button variant="outline" onClick={() => {
                setSearchQuery("");
                setSelectedCategories([]);
                setSelectedLevels([]);
              }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Enquire Now Modal */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-xl">Enquire Now</DialogTitle>
            <DialogDescription>
              Submit your details to get more information about the <strong className="text-indigo-600">{enquireCourse}</strong> course.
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
