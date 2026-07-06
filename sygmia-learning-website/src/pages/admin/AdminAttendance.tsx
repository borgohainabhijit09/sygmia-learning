import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Calendar as CalendarIcon, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { api } from "@/lib/api";

export function AdminAttendance() {
  const [attendance, setAttendance] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchAttendance = async () => {
    try {
      const res = await api.get('/admin/attendance');
      setAttendance(res.data);
    } catch (err) {
      console.error("Failed to fetch attendance", err);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const handleMark = async (studentId: string, status: string) => {
    try {
      await api.post('/admin/attendance', { studentId, status });
      await fetchAttendance();
    } catch (err) {
      console.error("Failed to mark attendance", err);
    }
  };

  const filteredAttendance = attendance.filter(item => 
    (item.student.firstName + " " + item.student.lastName).toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Attendance Tracker</h1>
        <p className="text-slate-500 mt-2 text-lg">Monitor and record student attendance across all active batches.</p>
      </div>

      <Card className="border-slate-200 shadow-sm">
        <CardHeader className="pb-3 border-b border-slate-100 bg-white rounded-t-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-xl text-slate-800">Today's Attendance</CardTitle>
              <CardDescription>October 24, 2023</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                <Input
                  type="search"
                  placeholder="Search students..."
                  className="pl-9 bg-slate-50 border-slate-200 focus-visible:ring-indigo-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button variant="outline" className="border-slate-200 hover:bg-slate-50">
                <CalendarIcon className="h-4 w-4 mr-2" />
                Date
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[300px]">Student</TableHead>

                <TableHead>Status</TableHead>
                <TableHead className="text-right">Quick Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAttendance.length > 0 ? filteredAttendance.map((item) => (
                <TableRow key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 border border-slate-200">
                        <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${item.student.firstName} ${item.student.lastName}`} />
                        <AvatarFallback className="bg-indigo-50 text-indigo-700 font-medium">{item.student.firstName[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-medium text-slate-900">{item.student.firstName} {item.student.lastName}</span>
                        <span className="text-xs text-slate-500">{item.student.email}</span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    {item.status === 'PRESENT' ? (
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Present</Badge>
                    ) : item.status === 'ABSENT' ? (
                      <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Absent</Badge>
                    ) : (
                      <Badge variant="outline" className="bg-slate-50 text-slate-500 border-slate-200">Unmarked</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleMark(item.id, 'PRESENT')}
                        className="h-8 border-green-200 bg-green-50 text-green-700 hover:bg-green-100 hover:text-green-800"
                      >
                        <CheckCircle2 className="w-4 h-4 mr-1" />
                        Mark Present
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleMark(item.id, 'ABSENT')}
                        className="h-8 border-red-200 bg-red-50 text-red-700 hover:bg-red-100 hover:text-red-800"
                      >
                        <XCircle className="w-4 h-4 mr-1" />
                        Mark Absent
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-slate-500">
                    No attendance records found.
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
