import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronLeft, PlayCircle, FileText, CheckCircle2 } from "lucide-react";
import { api } from "@/lib/api";

export function StudentCourseView() {
  const { id } = useParams();
  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourseContent();
  }, [id]);

  const fetchCourseContent = async () => {
    try {
      const res = await api.get(`/student/courses/${id}/content`);
      setCourse(res.data);
    } catch (err) {
      console.error("Failed to fetch course content", err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleProgress = async (chapterId: string, completed: boolean) => {
    try {
      // Optimistic update
      setCourse((prev: any) => {
        const newCourse = { ...prev };
        newCourse.modules = newCourse.modules.map((m: any) => ({
          ...m,
          chapters: m.chapters.map((c: any) => {
            if (c.id === chapterId) {
              return {
                ...c,
                progress: [{ completed }] // Mocking the updated progress array
              };
            }
            return c;
          })
        }));
        return newCourse;
      });

      await api.post(`/student/chapters/${chapterId}/progress`, { completed });
      await fetchCourseContent(); // Sync with actual state
    } catch (err) {
      console.error("Failed to toggle progress", err);
      // Revert optimism by re-fetching
      fetchCourseContent();
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-slate-500">Loading course content...</div>;
  }

  if (!course) {
    return <div className="p-8 text-center text-slate-500">Course not found.</div>;
  }

  // Calculate overall progress
  let totalChapters = 0;
  let completedChapters = 0;

  course.modules?.forEach((m: any) => {
    totalChapters += m.chapters?.length || 0;
    m.chapters?.forEach((c: any) => {
      const isCompleted = c.progress?.[0]?.completed === true;
      if (isCompleted) completedChapters++;
    });
  });

  const progressPercentage = totalChapters > 0 ? Math.round((completedChapters / totalChapters) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-8 mt-4 pb-12">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-start gap-4">
          <Link to="/student/courses" className={cn(buttonVariants({ variant: "outline", size: "icon" }), "mt-1 shrink-0")}>
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{course.title}</h1>
            <p className="text-slate-500 mt-2 text-lg">{course.description}</p>
          </div>
        </div>
        
        <div className="w-full md:w-64 bg-slate-50 p-4 rounded-lg border border-slate-100 shrink-0">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-slate-700">Your Progress</span>
            <span className="text-sm font-bold text-indigo-600">{progressPercentage}%</span>
          </div>
          <Progress value={progressPercentage} className="h-2.5" />
          <p className="text-xs text-slate-500 mt-2 font-medium">
            {completedChapters} of {totalChapters} chapters completed
          </p>
        </div>
      </div>

      {/* Modules List */}
      <div className="space-y-6">
        {course.modules?.length === 0 && (
          <div className="text-center p-8 bg-slate-50 rounded-lg border-2 border-dashed">
            <p className="text-slate-500 font-medium">This course doesn't have any content yet.</p>
          </div>
        )}

        {course.modules?.map((module: any, idx: number) => {
          const moduleCompleted = module.chapters?.length > 0 && module.chapters.every((c: any) => c.progress?.[0]?.completed === true);

          return (
            <Card key={module.id} className="overflow-hidden border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="bg-slate-50 border-b flex flex-row items-center justify-between py-4">
                <div>
                  <p className="text-sm font-bold tracking-widest text-indigo-500 uppercase mb-1">Module {idx + 1}</p>
                  <CardTitle className="text-xl flex items-center gap-3">
                    {module.title}
                  </CardTitle>
                </div>
                {moduleCompleted && (
                  <div className="bg-emerald-100 text-emerald-700 p-2 rounded-full">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                )}
              </CardHeader>
              
              <CardContent className="p-0">
                {module.chapters?.length === 0 ? (
                  <div className="p-4 text-center text-sm text-slate-500">No chapters in this module.</div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {module.chapters?.map((chapter: any, cIdx: number) => {
                      const isCompleted = chapter.progress?.[0]?.completed === true;
                      
                      return (
                        <div 
                          key={chapter.id} 
                          className={`flex items-start gap-4 p-5 transition-colors ${isCompleted ? 'bg-slate-50/50' : 'hover:bg-slate-50'}`}
                        >
                          <div className="flex items-center h-6 mt-0.5">
                            <Checkbox 
                              checked={isCompleted} 
                              onCheckedChange={(checked) => handleToggleProgress(chapter.id, checked as boolean)}
                              className="w-5 h-5 rounded border-slate-300 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                            />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <h4 className={`text-base font-semibold leading-tight mb-1 ${isCompleted ? 'text-slate-500 line-through' : 'text-slate-900'}`}>
                              {cIdx + 1}. {chapter.title}
                            </h4>
                            {chapter.content && (
                              <p className="text-sm text-slate-500 line-clamp-2 mt-1">{chapter.content}</p>
                            )}
                            
                            {chapter.videoUrl && (
                              <div className="mt-3 flex items-center gap-2">
                                <Button variant="secondary" size="sm" className="h-8 text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100">
                                  <PlayCircle className="w-3.5 h-3.5 mr-2" />
                                  Watch Video
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
