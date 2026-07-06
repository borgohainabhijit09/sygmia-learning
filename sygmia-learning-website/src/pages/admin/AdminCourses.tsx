import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export function AdminCourses() {
  const [courses, setCourses] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get('/courses');
        setCourses(res.data);
      } catch (err) {
        console.error('Failed to fetch courses', err);
      }
    };
    fetchCourses();
  }, []);
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Manage Courses</h1>
          <p className="text-slate-500 mt-2">Create and edit courses, modules, and chapters.</p>
        </div>
        <Link to="/admin/courses/new">
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Create Course
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.length === 0 ? (
          <p className="text-slate-500">No courses found. Create one to get started.</p>
        ) : (
          courses.map((course) => (
            <Card key={course.id} className="overflow-hidden">
              <img 
                src={course.thumbnail || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop"} 
                className="w-full h-48 object-cover" 
                alt={course.title}
              />
              <CardContent className="p-4 flex flex-col justify-between h-[180px]">
                <div>
                  <h3 className="font-bold text-lg mb-2 line-clamp-1">{course.title}</h3>
                  <p className="text-sm text-slate-500 mb-4 line-clamp-2">{course.description}</p>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => navigate(`/admin/courses/${course.id}`)}
                  >
                    Edit Course
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                    onClick={async () => {
                      if (window.confirm('Are you sure you want to delete this course? This will remove all associated modules, chapters, and enrollments.')) {
                        try {
                          await api.delete(`/courses/${course.id}`);
                          setCourses(courses.filter(c => c.id !== course.id));
                        } catch (err) {
                          alert('Failed to delete course');
                        }
                      }
                    }}
                  >
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
