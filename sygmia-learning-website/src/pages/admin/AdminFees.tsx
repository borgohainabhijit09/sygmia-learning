import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, CreditCard, Search, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";

export function AdminFees() {
  const [fees, setFees] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Form State
  const [studentId, setStudentId] = useState("");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const fetchFees = async () => {
    try {
      const res = await api.get('/admin/fees');
      setFees(res.data);
    } catch (err) {
      console.error("Failed to fetch fees", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await api.get('/admin/students');
      setStudents(res.data);
    } catch (err) {
      console.error("Failed to fetch students", err);
    }
  };

  useEffect(() => {
    fetchFees();
    fetchStudents();
  }, []);

  const handleRecordFee = async () => {
    try {
      await api.post('/admin/fees', { studentId, title, amount });
      setIsDialogOpen(false);
      setStudentId("");
      setTitle("");
      setAmount("");
      fetchFees();
      alert("Invoice raised successfully!");
    } catch (err) {
      console.error("Failed to raise invoice", err);
      alert("Error raising invoice.");
    }
  };

  const handleMarkAsPaid = async (id: string) => {
    try {
      await api.put(`/admin/fees/${id}/pay`);
      fetchFees();
    } catch (err) {
      console.error("Failed to mark as paid", err);
      alert("Error marking invoice as paid.");
    }
  };

  const activeCoursesForStudent = students.find(s => s.id === studentId)?.enrollments?.map((e: any) => e.course) || [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Fees Management</h1>
          <p className="text-slate-500 mt-1">Track student payments and raise invoices.</p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Raise Invoice
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle>All Invoices</CardTitle>
          <div className="relative w-64">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <Input className="pl-9 bg-slate-50 border-slate-200" placeholder="Search invoices..." />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Amount (₹)</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center p-8 text-slate-500">Loading invoices...</TableCell>
                </TableRow>
              ) : fees.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center p-8 text-slate-500 border-dashed border-2 m-4 rounded-xl bg-slate-50">
                    <div className="flex flex-col items-center justify-center">
                      <CreditCard className="w-10 h-10 text-slate-300 mb-2" />
                      <p>No invoices raised yet.</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                fees.map((fee) => (
                  <TableRow key={fee.id}>
                    <TableCell>
                      <div className="font-medium text-slate-900">{fee.student.firstName} {fee.student.lastName}</div>
                      <div className="text-xs text-slate-500">{fee.student.email}</div>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">{fee.title}</TableCell>
                    <TableCell className="font-semibold text-emerald-600">₹{fee.amount.toLocaleString()}</TableCell>
                    <TableCell>
                      {fee.status === 'PAID' ? (
                        <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border-transparent">PAID</Badge>
                      ) : (
                        <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-200 border-transparent">PENDING</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-slate-500">
                      {new Date(fee.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      {fee.status === 'PENDING' ? (
                        <Button variant="outline" size="sm" onClick={() => handleMarkAsPaid(fee.id)} className="text-emerald-600 border-emerald-200 hover:bg-emerald-50">
                          <CheckCircle className="w-4 h-4 mr-1" /> Mark Paid
                        </Button>
                      ) : (
                        <Button variant="ghost" size="sm" className="text-indigo-600 font-medium" onClick={() => window.print()}>Receipt</Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Raise New Invoice</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium mb-1 block">Student</label>
              <select 
                className="w-full h-10 border border-slate-200 rounded-md px-3 bg-white"
                value={studentId}
                onChange={(e) => {
                  setStudentId(e.target.value);
                }}
              >
                <option value="" disabled>Select Student</option>
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.firstName} {s.lastName} ({s.email})</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="text-sm font-medium">Fee Description/Title</label>
              <Input 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                placeholder="e.g. Monthly Tuition Fee"
                className="mt-1" 
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-1 block">Amount (₹)</label>
              <Input 
                type="number" 
                placeholder="e.g. 5000" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button 
              className="bg-indigo-600 hover:bg-indigo-700 text-white" 
              onClick={handleRecordFee}
              disabled={!studentId || !title || !amount}
            >
              Raise Invoice
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
