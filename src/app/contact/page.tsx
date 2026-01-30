import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | African Bush Camps",
  description:
    "Get in touch with African Bush Camps. Our team is ready to help you plan your perfect safari.",
};

const offices = [
  {
    location: "Victoria Falls, Zimbabwe",
    phone: "+263 83 284 2618",
    email: "reservations@africanbushcamps.com",
    hours: "Mon-Fri: 8am-5pm CAT",
  },
  {
    location: "Maun, Botswana",
    phone: "+267 686 1243",
    email: "botswana@africanbushcamps.com",
    hours: "Mon-Fri: 8am-5pm CAT",
  },
  {
    location: "South Africa",
    phone: "+27 11 438 4650",
    email: "sales@africanbushcamps.com",
    hours: "Mon-Fri: 8am-5pm SAST",
  },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-primary">
          <div className="container-custom">
            <div className="max-w-3xl">
              <p className="text-accent uppercase tracking-widest text-sm mb-4">
                Get in Touch
              </p>
              <h1 className="font-serif text-cream text-4xl md:text-5xl lg:text-6xl mb-6">
                Contact Us
              </h1>
              <p className="text-cream/70 text-lg">
                Whether you're ready to book or just exploring options, our team
                is here to help create your perfect safari experience.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section-padding bg-cream">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="font-serif text-primary text-2xl mb-6">
                  Send Us a Message
                </h2>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="John" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Smith" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone (Optional)</Label>
                    <Input id="phone" type="tel" placeholder="+1 234 567 8900" />
                  </div>
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="Safari Enquiry" />
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your dream safari..."
                      rows={5}
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-accent hover:bg-accent-orange text-primary font-semibold rounded-full"
                  >
                    Send Message
                  </Button>
                </form>
              </div>

              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-primary text-2xl mb-6">
                    Our Offices
                  </h2>
                  <div className="space-y-6">
                    {offices.map((office) => (
                      <div
                        key={office.location}
                        className="bg-soft-grey rounded-xl p-6"
                      >
                        <div className="flex items-start gap-4 mb-4">
                          <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                          <div>
                            <h3 className="font-medium text-primary">
                              {office.location}
                            </h3>
                          </div>
                        </div>
                        <div className="space-y-2 pl-9">
                          <a
                            href={`tel:${office.phone}`}
                            className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
                          >
                            <Phone className="w-4 h-4" />
                            <span>{office.phone}</span>
                          </a>
                          <a
                            href={`mailto:${office.email}`}
                            className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
                          >
                            <Mail className="w-4 h-4" />
                            <span>{office.email}</span>
                          </a>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>{office.hours}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Emergency Contact */}
                <div className="bg-primary rounded-xl p-6">
                  <h3 className="font-serif text-cream text-lg mb-3">
                    24/7 Emergency Line
                  </h3>
                  <p className="text-cream/70 text-sm mb-4">
                    For guests currently on safari requiring urgent assistance.
                  </p>
                  <a
                    href="tel:+263772123456"
                    className="inline-flex items-center gap-2 text-accent font-medium"
                  >
                    <Phone className="w-5 h-5" />
                    <span>+263 77 212 3456</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Placeholder */}
        <section className="h-96 bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
          <p className="text-cream/50 text-lg">Interactive Map Placeholder</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
