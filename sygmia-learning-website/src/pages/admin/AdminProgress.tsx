import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Search, Filter, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { api } from "@/lib/api";

export function AdminProgress() {
  const [progressData, setProgressData] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const res = await api.get('/admin/progress');
        setProgressData(res.data);
      } catch (err) {
        console.error('Failed to fetch progress', err);
      }
    };
    fetchProgress();
  }, []);

  const filteredProgress = progressData.filter(item => 
    item.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.course.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Student Progress</h1>
        <p className="text-slate-500 mt-2 text-lg">Track course completion and learning progress across all enrolled students.</p>
      </div>

      <Card className="border-slate-200 shadow-sm">
        <CardHeader className="pb-3 border-b border-slate-100 bg-white rounded-t-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-xl text-slate-800">Course Progress</CardTitle>
              <CardDescription>Monitor how far along students are in their respective courses.</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                <Input
                  type="search"
                  placeholder="Search students or courses..."
                  className="pl-9 bg-slate-50 border-slate-200 focus-visible:ring-indigo-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button variant="outline" className="border-slate-200 hover:bg-slate-50">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[300px]">Student</TableHead>
                <TableHead>Course</TableHead>
                <TableHead className="w-[300px]">Progress</TableHead>
                <TableHead>Last Active</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProgress.length > 0 ? filteredProgress.map((item) => (
                <TableRow key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 border border-slate-200">
                        <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${item.studentName}`} />
                        <AvatarFallback className="bg-indigo-50 text-indigo-700 font-medium">{item.studentName[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-medium text-slate-900">{item.studentName}</span>
                        <span className="text-xs text-slate-500">{item.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm text-slate-700">
                      <BookOpen className="w-4 h-4 mr-2 text-indigo-500" />
                      {item.course}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-slate-700">{item.progress}% Completed</span>
                        <span className="text-slate-500">
                          {item.progress === 100 ? 'Graduated' : 'In Progress'}
                        </span>
                      </div>
                      <Progress value={item.progress} className={`h-2 ${item.progress === 100 ? 'bg-green-100' : 'bg-indigo-100'}`} indicatorClassName={item.progress === 100 ? 'bg-green-500' : 'bg-indigo-600'} />
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-slate-500">
                    {item.lastActive}
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-slate-500">
                    No progress data found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
