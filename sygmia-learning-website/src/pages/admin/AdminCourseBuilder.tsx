import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Save, BookOpen } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { useParams, useNavigate } from "react-router-dom";

export function AdminCourseBuilder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [modules, setModules] = useState<any[]>([]);
  const [isModuleDialogOpen, setIsModuleDialogOpen] = useState(false);
  const [moduleTitle, setModuleTitle] = useState("");
  const [moduleDescription, setModuleDescription] = useState("");

  const [isChapterDialogOpen, setIsChapterDialogOpen] = useState(false);
  const [activeModuleId, setActiveModuleId] = useState("");
  const [chapterTitle, setChapterTitle] = useState("");
  const [chapterContent, setChapterContent] = useState("");
  const [chapterVideoUrl, setChapterVideoUrl] = useState("");

  useEffect(() => {
    if (id && id !== 'new') {
      setIsEditing(true);
      const fetchCourse = async () => {
        try {
          const res = await api.get(`/courses/${id}`);
          setTitle(res.data.title);
          setDescription(res.data.description || "");
          setThumbnail(res.data.thumbnail || "");
          setModules(res.data.modules || []);
        } catch (err) {
          console.error("Failed to fetch course", err);
        }
      };
      fetchCourse();
    }
  }, [id]);

  const handleSave = async () => {
    try {
      if (isEditing) {
        await api.put(`/courses/${id}`, { title, description, thumbnail });
        alert("Course updated successfully!");
      } else {
        await api.post('/courses', { title, description, thumbnail });
        alert("Course created successfully!");
        navigate('/admin/courses');
      }
    } catch (err) {
      console.error("Failed to save course", err);
      alert("Error saving course");
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this course? This action cannot be undone and will delete all associated modules and chapters.")) {
      try {
        await api.delete(`/courses/${id}`);
        navigate('/admin/courses');
      } catch (err) {
        console.error("Failed to delete course", err);
        alert("Error deleting course");
      }
    }
  };

  const handleAddModule = async () => {
    if (!id || id === 'new') {
      alert("Please save the course first before adding modules.");
      return;
    }
    try {
      await api.post(`/courses/${id}/modules`, {
        title: moduleTitle,
        description: moduleDescription,
        order: modules.length + 1
      });
      setIsModuleDialogOpen(false);
      setModuleTitle("");
      setModuleDescription("");
      // refresh
      const res = await api.get(`/courses/${id}`);
      setModules(res.data.modules || []);
    } catch (err) {
      alert("Failed to add module");
    }
  };

  const handleOpenAddChapter = (moduleId: string) => {
    setActiveModuleId(moduleId);
    setChapterTitle("");
    setChapterContent("");
    setChapterVideoUrl("");
    setIsChapterDialogOpen(true);
  };

  const handleAddChapter = async () => {
    try {
      const activeModule = modules.find(m => m.id === activeModuleId);
      const newOrder = activeModule?.chapters ? activeModule.chapters.length + 1 : 1;
      
      await api.post(`/courses/modules/${activeModuleId}/chapters`, {
        title: chapterTitle,
        content: chapterContent,
        videoUrl: chapterVideoUrl,
        order: newOrder
      });
      setIsChapterDialogOpen(false);
      // refresh
      const res = await api.get(`/courses/${id}`);
      setModules(res.data.modules || []);
    } catch (err) {
      alert("Failed to add chapter");
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{isEditing ? "Edit Course" : "Create Course"}</h1>
          <p className="text-slate-500 mt-2">Build your course curriculum.</p>
        </div>
        <div className="flex gap-3">
          {isEditing && (
            <Button variant="outline" onClick={handleDelete} className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700">
              Delete Course
            </Button>
          )}
          <Button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700 text-white">
            <Save className="w-4 h-4 mr-2" />
            Save Course
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Course Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Course Title</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border-slate-200 rounded-md shadow-sm h-10 px-3 border"
              placeholder="e.g. Advanced React Patterns"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Thumbnail URL</label>
            <input 
              type="text" 
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
              className="w-full border-slate-200 rounded-md shadow-sm h-10 px-3 border"
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border-slate-200 rounded-md shadow-sm p-3 border h-32"
              placeholder="Course description..."
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Curriculum (Modules & Chapters)</CardTitle>
          <Button variant="outline" size="sm" onClick={() => setIsModuleDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Module
          </Button>
        </CardHeader>
        <CardContent>
          {modules.length === 0 ? (
            <div className="text-center py-10 bg-slate-50 border border-dashed border-slate-200 rounded-lg">
              <p className="text-slate-500">No modules added yet. Click "Add Module" to start building.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {modules.map((mod: any, index: number) => (
                <div key={mod.id} className="p-4 border rounded-lg bg-white shadow-sm flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-indigo-500" /> Module {index + 1}: {mod.title}
                    </h3>
                    <Button variant="ghost" size="sm" onClick={() => handleOpenAddChapter(mod.id)} className="text-indigo-600">
                      <Plus className="w-4 h-4 mr-1" /> Add Chapter
                    </Button>
                  </div>
                  <p className="text-sm text-slate-500">{mod.description}</p>
                  
                  {mod.chapters && mod.chapters.length > 0 && (
                    <div className="mt-3 pl-6 border-l-2 border-indigo-100 space-y-2">
                      {mod.chapters.map((ch: any, chIdx: number) => (
                        <div key={ch.id} className="text-sm bg-slate-50 p-2 rounded-md border border-slate-100">
                          <span className="font-medium">Chapter {chIdx + 1}:</span> {ch.title}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isModuleDialogOpen} onOpenChange={setIsModuleDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Module</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium">Module Title</label>
              <Input value={moduleTitle} onChange={e => setModuleTitle(e.target.value)} placeholder="e.g. Introduction" />
            </div>
            <div>
              <label className="text-sm font-medium">Description</label>
              <textarea 
                className="w-full border-slate-200 rounded-md p-2 border" 
                value={moduleDescription} 
                onChange={e => setModuleDescription(e.target.value)} 
                placeholder="Module description..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModuleDialogOpen(false)}>Cancel</Button>
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white" onClick={handleAddModule}>Add</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={isChapterDialogOpen} onOpenChange={setIsChapterDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Chapter</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium">Chapter Title</label>
              <Input value={chapterTitle} onChange={e => setChapterTitle(e.target.value)} placeholder="e.g. Setting up the environment" />
            </div>
            <div>
              <label className="text-sm font-medium">Video URL (optional)</label>
              <Input value={chapterVideoUrl} onChange={e => setChapterVideoUrl(e.target.value)} placeholder="https://..." />
            </div>
            <div>
              <label className="text-sm font-medium">Content / Text</label>
              <textarea 
                className="w-full border-slate-200 rounded-md p-2 border h-32" 
                value={chapterContent} 
                onChange={e => setChapterContent(e.target.value)} 
                placeholder="Chapter content..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsChapterDialogOpen(false)}>Cancel</Button>
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white" onClick={handleAddChapter}>Add Chapter</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
