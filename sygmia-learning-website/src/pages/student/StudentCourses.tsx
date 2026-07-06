import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";

export function StudentCourses() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get('/student/courses');
        setCourses(res.data);
      } catch (err) {
        console.error('Failed to fetch enrolled courses', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 pb-10">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">My Courses</h1>
        <p className="text-slate-500 mt-2 text-lg">Continue learning from where you left off.</p>
      </div>

      {loading ? (
        <div className="flex justify-center p-12">
          <p className="text-slate-500">Loading courses...</p>
        </div>
      ) : courses.length === 0 ? (
        <Card className="border-dashed border-2 bg-slate-50">
          <CardContent className="flex flex-col items-center justify-center p-12">
            <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mb-4">
              <BookOpen className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-700">No Courses Enrolled</h3>
            <p className="text-slate-500 mt-2 text-center max-w-sm">
              You haven't been enrolled in any courses yet. Once assigned, they will appear here.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card key={course.id} className="overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col">
              <div className="aspect-video w-full bg-slate-900 relative">
                {course.thumbnail ? (
                  <img src={course.thumbnail} alt={course.title} className="object-cover w-full h-full opacity-80" />
                ) : (
                  <div className="flex items-center justify-center h-full opacity-50">
                    <BookOpen className="w-12 h-12 text-white" />
                  </div>
                )}
              </div>
              <CardContent className="p-6 flex flex-col flex-grow">
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-slate-900 line-clamp-2 mb-2">{course.title}</h3>
                  <p className="text-sm text-slate-500 line-clamp-3 mb-4">{course.description}</p>
                </div>
                
                <div className="space-y-4 mt-auto">
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>Enrolled on {new Date(course.enrolledAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <Link to={`/student/courses/${course.id}/learn`} className="w-full">
                    <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
                      Continue Course
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
