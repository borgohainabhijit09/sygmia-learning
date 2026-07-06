import { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { api } from "@/lib/api";

export function StudentFees() {
  const [payments, setPayments] = useState<any[]>([]);

  useEffect(() => {
    const fetchFees = async () => {
      try {
        const res = await api.get('/student/fees');
        setPayments(res.data);
      } catch (err) {
        console.error('Failed to fetch fees', err);
      }
    };
    fetchFees();
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Fees & Payments</h1>
      <p className="text-slate-500">View your fee payment history.</p>
      
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date Raised</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-slate-500 py-6">No payment records found.</TableCell>
                </TableRow>
              ) : (
                payments.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">{new Date(record.createdAt).toLocaleDateString()}</TableCell>
                    <TableCell>{record.title}</TableCell>
                    <TableCell className="font-medium text-emerald-600">₹{record.amount.toLocaleString()}</TableCell>
                    <TableCell className="text-right">
                      {record.status === 'PAID' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                          PAID
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                          PENDING
                        </span>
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
