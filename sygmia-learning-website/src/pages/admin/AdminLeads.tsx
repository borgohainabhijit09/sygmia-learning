import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Search, Filter, MoreHorizontal, Mail, Phone, ExternalLink } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function AdminLeads() {
  const [searchTerm, setSearchTerm] = useState("");

  const allLeads = [
    { id: "L-1042", name: "Arjun Kumar", phone: "+91 9876543210", email: "arjun@example.com", course: "Full Stack Web Development", status: "New", source: "Website Banner", date: "Today, 10:42 AM" },
    { id: "L-1041", name: "Priya Singh", phone: "+91 8765432109", email: "priya@example.com", course: "UI/UX Design Mastery", status: "Contacted", source: "Course Page", date: "Today, 09:15 AM" },
    { id: "L-1040", name: "Rahul Sharma", phone: "+91 7654321098", email: "rahul@example.com", course: "Backend Engineering Intern", status: "Enrolled", source: "Internships Page", date: "Yesterday" },
    { id: "L-1039", name: "Neha Patel", phone: "+91 6543210987", email: "neha@example.com", course: "AI/ML Intern", status: "New", source: "Popup Modal", date: "Yesterday" },
    { id: "L-1038", name: "Vikram Reddy", phone: "+91 5432109876", email: "vikram@example.com", course: "Full Stack Web Development", status: "Dropped", source: "Website Banner", date: "2 days ago" },
    { id: "L-1037", name: "Ananya Desai", phone: "+91 4321098765", email: "ananya@example.com", course: "Data Science & AI", status: "Contacted", source: "Course Page", date: "2 days ago" },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "New":
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-transparent">New</Badge>;
      case "Contacted":
        return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-200 border-transparent">Contacted</Badge>;
      case "Enrolled":
        return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border-transparent">Enrolled</Badge>;
      case "Dropped":
        return <Badge className="bg-slate-100 text-slate-700 hover:bg-slate-200 border-transparent">Dropped</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Lead Management</h1>
          <p className="text-slate-500 mt-1">Manage prospective students and track enrollment pipeline.</p>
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
                   placeholder="Search by name, email or phone..." 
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
                <TableHead>Lead Info</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Course Interest</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allLeads.map((lead) => (
                <TableRow key={lead.id} className="hover:bg-slate-50/50">
                  <TableCell>
                    <div className="font-medium text-slate-900">{lead.name}</div>
                    <div className="text-xs text-slate-500">{lead.id} • {lead.date}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1 text-sm text-slate-600">
                      <div className="flex items-center gap-1"><Mail className="w-3 h-3"/> {lead.email}</div>
                      <div className="flex items-center gap-1"><Phone className="w-3 h-3"/> {lead.phone}</div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-slate-700">
                    {lead.course}
                  </TableCell>
                  <TableCell className="text-sm text-slate-500">
                    {lead.source}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(lead.status)}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost" }), "h-8 w-8 p-0")}>
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>
                          <ExternalLink className="mr-2 h-4 w-4" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-amber-600">Mark as Contacted</DropdownMenuItem>
                        <DropdownMenuItem className="text-emerald-600">Mark as Enrolled</DropdownMenuItem>
                        <DropdownMenuItem className="text-slate-600">Mark as Dropped</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
