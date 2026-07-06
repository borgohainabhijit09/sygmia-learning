import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Search, Filter, MoreHorizontal, Mail, Lock, Shield, Ban, BookOpen } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, DropdownMenuGroup } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { api } from "@/lib/api";

export function AdminStudents() {
  const [searchTerm, setSearchTerm] = useState("");
  const [students, setStudents] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [selectedStudentForCourse, setSelectedStudentForCourse] = useState<any>(null);
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState<string>("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await api.get('/admin/students');
        setStudents(res.data);
      } catch (err) {
        console.error("Failed to fetch students", err);
      }
    };
    const fetchCourses = async () => {
      try {
        const res = await api.get('/courses');
        setCourses(res.data);
      } catch (err) {
        console.error("Failed to fetch courses", err);
      }
    };
    fetchStudents();
    fetchCourses();
  }, []);

  const handleAssignCourse = async () => {
    if (!selectedStudentForCourse || !selectedCourseId) return;
    try {
      await api.post('/admin/enrollments', {
        studentId: selectedStudentForCourse.id,
        courseId: selectedCourseId
      });
      alert('Course assigned successfully!');
      setIsAssignDialogOpen(false);
      // refetch students
      const res = await api.get('/admin/students');
      setStudents(res.data);
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to assign course');
    }
  };

  const filteredStudents = students.filter(s => 
    (s.firstName + " " + s.lastName).toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (isActive: boolean) => {
    if (isActive) {
      return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border-transparent">Active</Badge>;
    } else {
      return <Badge className="bg-red-100 text-red-700 hover:bg-red-200 border-transparent">Suspended</Badge>;
    }
  };

  const handleToggleSuspend = async (studentId: string, currentStatus: boolean) => {
    if (confirm(`Are you sure you want to ${currentStatus ? 'suspend' : 'activate'} this account?`)) {
      try {
        await api.put(`/admin/students/${studentId}/suspend`);
        setStudents(students.map(s => s.id === studentId ? { ...s, isActive: !currentStatus } : s));
      } catch (err) {
        console.error("Failed to toggle status", err);
        alert("Failed to update student status");
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Student Management</h1>
          <p className="text-slate-500 mt-1">Manage enrolled students, track progress and handle accounts.</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline"><Filter className="w-4 h-4 mr-2" /> Filter</Button>
          <Button className="bg-indigo-600 hover:bg-indigo-700">Export CSV</Button>
        </div>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <Input
                  placeholder="Search by student name or ID..."
                  className="pl-9 w-[300px] md:w-[400px]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Enrolled Course</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student) => (
                <TableRow key={student.id} className="hover:bg-slate-50/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${student.firstName} ${student.lastName}`} alt={student.firstName} />
                        <AvatarFallback>{student.firstName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-slate-900">{student.firstName} {student.lastName}</div>
                        <div className="text-xs text-slate-500">{student.id.substring(0,8)}... • {student.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium text-slate-700">
                      {student.enrollments?.length > 0 
                        ? student.enrollments.map((e: any) => e.course.title).join(', ') 
                        : "No courses"}
                    </div>
                    <div className="text-xs text-slate-500">Joined {new Date(student.createdAt).toLocaleDateString()}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-full max-w-[100px] h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-indigo-500 rounded-full"
                          style={{ width: "0%" }}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-600">0%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(student.isActive !== false)}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost" }), "h-8 w-8 p-0")}>
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuGroup>
                          <DropdownMenuLabel>Account Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => {
                            setSelectedStudentForCourse(student);
                            setSelectedCourseId("");
                            setIsAssignDialogOpen(true);
                          }}>
                            <BookOpen className="mr-2 h-4 w-4" /> Assign Course
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => alert("Viewing profile is not yet implemented")}>
                            <Shield className="mr-2 h-4 w-4" /> View Full Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => alert("Email integration coming soon!")}>
                            <Mail className="mr-2 h-4 w-4" /> Send Email
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className={student.isActive !== false ? "text-red-600" : "text-emerald-600"} onClick={() => handleToggleSuspend(student.id, student.isActive !== false)}>
                            <Ban className="mr-2 h-4 w-4" /> {student.isActive !== false ? 'Suspend Account' : 'Activate Account'}
                          </DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Course to {selectedStudentForCourse?.firstName}</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <Select value={selectedCourseId} onValueChange={setSelectedCourseId}>
              <SelectTrigger>
                <SelectValue placeholder="Select a course" />
              </SelectTrigger>
              <SelectContent>
                {courses.map(course => (
                  <SelectItem key={course.id} value={course.id}>{course.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAssignDialogOpen(false)}>Cancel</Button>
            <Button className="bg-indigo-600 hover:bg-indigo-700" onClick={handleAssignCourse} disabled={!selectedCourseId}>Assign</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
