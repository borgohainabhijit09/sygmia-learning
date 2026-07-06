import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function AdminProfile() {
  const { user } = useAuthStore();

  return (
    <div className="space-y-6 max-w-4xl mx-auto mt-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Admin Profile</h1>
        <p className="text-slate-500 mt-2 text-lg">Manage your personal information and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
          <Card className="border-slate-200 shadow-sm text-center">
            <CardContent className="pt-6">
              <Avatar className="h-32 w-32 mx-auto border-4 border-white shadow-lg">
                <AvatarImage src="https://i.pravatar.cc/150?img=11" alt="Admin" />
                <AvatarFallback className="bg-indigo-600 text-white font-medium text-4xl">AD</AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-bold text-slate-900 mt-4">{user?.firstName} {user?.lastName}</h2>
              <p className="text-sm text-slate-500 font-medium">System Administrator</p>
              
              <Button variant="outline" className="w-full mt-6 bg-slate-50 border-slate-200 hover:bg-slate-100" onClick={() => alert("Change Picture functionality coming soon!")}>
                Change Picture
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="border-b border-slate-100 bg-white rounded-t-xl">
              <CardTitle className="text-xl text-slate-800">Personal Information</CardTitle>
              <CardDescription>Update your contact details and basic info.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Profile saved successfully!"); }}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" defaultValue={user?.firstName || "Admin"} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" defaultValue={user?.lastName || "User"} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" defaultValue={user?.email || "admin@sygmia.com"} disabled className="bg-slate-50" />
                  <p className="text-xs text-slate-500 mt-1">Email address cannot be changed.</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="+91 98765 43210" />
                </div>
              </form>
            </CardContent>
            <CardFooter className="border-t border-slate-100 pt-6">
              <Button className="bg-indigo-600 hover:bg-indigo-700" onClick={() => alert("Profile saved successfully!")}>Save Changes</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
