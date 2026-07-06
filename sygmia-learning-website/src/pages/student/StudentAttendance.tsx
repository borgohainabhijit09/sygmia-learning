import { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { api } from "@/lib/api";

export function StudentAttendance() {
  const [attendances, setAttendances] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [markedToday, setMarkedToday] = useState(false);

  const fetchAttendance = async () => {
    try {
      const res = await api.get('/student/attendance');
      setAttendances(res.data);
      
      const today = new Date().toDateString();
      const hasMarked = res.data.some((record: any) => new Date(record.date).toDateString() === today);
      setMarkedToday(hasMarked);
    } catch (err) {
      console.error('Failed to fetch attendance', err);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const handleMarkAttendance = async () => {
    setLoading(true);
    try {
      await api.post('/student/attendance');
      await fetchAttendance();
    } catch (err) {
      console.error('Failed to mark attendance', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Attendance</h1>
          <p className="text-slate-500">View your attendance records here.</p>
        </div>
        <Button 
          onClick={handleMarkAttendance} 
          disabled={markedToday || loading}
          className={markedToday ? "bg-green-600 hover:bg-green-700 text-white" : "bg-indigo-600 hover:bg-indigo-700"}
        >
          {markedToday ? (
            <>
              <CheckCircle2 className="w-5 h-5 mr-2" />
              Marked Present
            </>
          ) : "Mark Attendance for Today"}
        </Button>
      </div>
      
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>

                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendances.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={2} className="text-center text-slate-500 py-6">No attendance records found.</TableCell>
                </TableRow>
              ) : (
                attendances.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">{new Date(record.date).toLocaleDateString()}</TableCell>

                    <TableCell>
                      {record.status === 'PRESENT' ? (
                        <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">Present</Badge>
                      ) : (
                        <Badge variant="outline" className="text-red-600 border-red-200 bg-red-50">Absent</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
