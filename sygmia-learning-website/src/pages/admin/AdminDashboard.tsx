import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserPlus, BookOpen, TrendingUp, ArrowUpRight } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export function AdminDashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeCourses: 0,
    completionRate: 0,
    revenue: 0,
    totalPayments: 0,
    recentPayments: [] as any[],
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/admin/dashboard-stats');
        setStats(response.data);
      } catch (error) {
        console.error('Failed to fetch stats', error);
      }
    };
    fetchStats();
  }, []);
  const recentPayments = stats.recentPayments || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Admin Overview</h1>
        <p className="text-slate-500 mt-1">High-level metrics and recent activity across the institute.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm bg-white hover:shadow-md transition-shadow">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Total Students</p>
                <h3 className="text-3xl font-bold text-slate-900">{stats.totalStudents}</h3>
              </div>
              <div className="p-3 bg-indigo-50 rounded-lg">
                <Users className="w-5 h-5 text-indigo-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="w-4 h-4 text-emerald-500 mr-1" />
              <span className="text-emerald-500 font-medium">+12%</span>
              <span className="text-slate-500 ml-2">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white hover:shadow-md transition-shadow">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Total Transactions</p>
                <h3 className="text-3xl font-bold text-slate-900">{stats.totalPayments}</h3>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-slate-500">Recorded payments</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white hover:shadow-md transition-shadow">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Active Courses</p>
                <h3 className="text-3xl font-bold text-slate-900">{stats.activeCourses}</h3>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <BookOpen className="w-5 h-5 text-purple-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-slate-500">2 upcoming batches</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-slate-900 text-white hover:shadow-md transition-shadow">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-400 mb-1">Total Revenue</p>
                <h3 className="text-3xl font-bold text-white">₹{stats.revenue.toLocaleString()}</h3>
              </div>
              <div className="p-3 bg-slate-800 rounded-lg">
                <ArrowUpRight className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="w-4 h-4 text-emerald-400 mr-1" />
              <span className="text-emerald-400 font-medium">+5.2%</span>
              <span className="text-slate-400 ml-2">from last month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <div>
          <Card className="border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2 border-b">
              <div className="space-y-1">
                <CardTitle className="text-xl">Recent Payments</CardTitle>
                <p className="text-sm text-slate-500">Latest fees collected from students.</p>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentPayments.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center p-8 text-slate-500">
                        No recent payments recorded.
                      </TableCell>
                    </TableRow>
                  ) : (
                    recentPayments.map((payment: any, i: number) => (
                      <TableRow key={i}>
                        <TableCell>
                          <div className="font-medium text-slate-900">{payment.name}</div>
                          <div className="text-xs text-slate-500">{payment.email}</div>
                        </TableCell>
                        <TableCell className="text-sm text-slate-600">{payment.course}</TableCell>
                        <TableCell className="text-sm font-medium text-emerald-600">
                          ₹{payment.amount.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          {payment.status === 'PAID' ? (
                            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border-transparent">PAID</Badge>
                          ) : (
                            <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-200 border-transparent">PENDING</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right text-sm text-slate-500">{payment.date}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
