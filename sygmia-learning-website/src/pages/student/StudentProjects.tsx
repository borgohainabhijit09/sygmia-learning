import { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadCloud } from "lucide-react";
import { api } from "@/lib/api";

export function StudentProjects() {
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get('/student/projects');
        setProjects(res.data);
      } catch (err) {
        console.error('Failed to fetch projects', err);
      }
    };
    fetchProjects();
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50">Pending</Badge>;
      case "submitted":
        return <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50">In Review</Badge>;
      case "graded":
        return <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">Graded</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Projects</h1>
      <p className="text-slate-500">Manage and submit your projects here.</p>
      
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Score</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-slate-500">No projects found.</TableCell>
                </TableRow>
              ) : (
                projects.map((sub) => (
                  <TableRow key={sub.id}>
                    <TableCell>
                      <div className="font-medium text-slate-900">{sub.assignment.title}</div>
                      <div className="text-xs text-slate-500">{sub.assignment.course.title}</div>
                    </TableCell>
                    <TableCell>
                      {sub.assignment.dueDate ? new Date(sub.assignment.dueDate).toLocaleDateString() : 'No Due Date'}
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(sub.status)}
                    </TableCell>
                    <TableCell className="font-medium">
                      {sub.score || "-"}
                    </TableCell>
                    <TableCell className="text-right">
                      {sub.status.toLowerCase() === "pending" ? (
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="bg-indigo-50 text-indigo-600 border-indigo-200 hover:bg-indigo-100"
                        >
                          <UploadCloud className="w-4 h-4 mr-2" />
                          Submit
                        </Button>
                      ) : (
                        <Button variant="ghost" size="sm">
                          View Details
                        </Button>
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
