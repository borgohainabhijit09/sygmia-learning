import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, MessageSquare, Send } from "lucide-react";

export function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent successfully. We will get back to you shortly.");
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20 relative">
      <div className="relative py-28 mb-16 text-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 bg-slate-950/85 z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1516387938699-a93567ec168e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Contact Us Background"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        <div className="relative z-20 max-w-4xl mx-auto px-4">
          <span className="inline-block py-1.5 px-4 mb-6 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-sm font-medium">We're Here For You</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">Get in Touch</h1>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Have questions about our courses or internship programs? Our team is here to help you make the best decision for your career.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-30 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Contact Info (Left Column) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-indigo-600 rounded-3xl p-8 md:p-10 text-white shadow-xl h-full flex flex-col justify-between overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

              <div className="relative z-10">
                <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
                <p className="text-indigo-100 mb-12">Fill up the form and our team will get back to you within 24 hours.</p>

                <div className="space-y-8">
                  <div className="flex items-start gap-5 group">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-indigo-200 text-sm mb-1">Call Us</h4>
                      <p className="font-medium text-lg">+91 98765 43210</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 group">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                      <Mail className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-indigo-200 text-sm mb-1">Email Us</h4>
                      <p className="font-medium text-lg">admissions@sygmia.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 group">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-indigo-200 text-sm mb-1">Visit Us</h4>
                      <p className="font-medium text-lg leading-relaxed">Sygmia Tech Hub, Phase 2, Hitec City, Hyderabad, 500081</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-12 pt-8 border-t border-indigo-500/50">
                <p className="text-sm text-indigo-200 font-medium tracking-wide uppercase">Working Hours</p>
                <p className="text-white mt-2 font-medium">Monday - Saturday, 9am to 6pm IST</p>
              </div>
            </div>
          </div>

          {/* Contact Form (Right Column) */}
          <div className="lg:col-span-3">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <MessageSquare className="text-indigo-600" /> Send us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="firstName" className="text-slate-700 font-medium">First Name</Label>
                    <Input id="firstName" placeholder="Rahul" required className="bg-slate-50 border-slate-200 focus-visible:ring-indigo-600 h-12" />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="lastName" className="text-slate-700 font-medium">Last Name</Label>
                    <Input id="lastName" placeholder="Sharma" required className="bg-slate-50 border-slate-200 focus-visible:ring-indigo-600 h-12" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-slate-700 font-medium">Email Address</Label>
                    <Input id="email" type="email" placeholder="rahul@example.com" required className="bg-slate-50 border-slate-200 focus-visible:ring-indigo-600 h-12" />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="phone" className="text-slate-700 font-medium">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+91 98765 43210" required className="bg-slate-50 border-slate-200 focus-visible:ring-indigo-600 h-12" />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="subject" className="text-slate-700 font-medium">Subject</Label>
                  <Input id="subject" placeholder="What is this regarding?" required className="bg-slate-50 border-slate-200 focus-visible:ring-indigo-600 h-12" />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="message" className="text-slate-700 font-medium">Message</Label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us how we can help you..."
                    required
                    className="flex w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm shadow-sm transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:border-transparent resize-none"
                  ></textarea>
                </div>

                <Button type="submit" className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 h-14 px-8 text-base shadow-lg shadow-indigo-600/20 rounded-xl group mt-4">
                  Send Message <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
