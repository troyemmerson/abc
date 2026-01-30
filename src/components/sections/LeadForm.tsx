"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Calendar,
  Users,
  DollarSign,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const destinations = [
  "Botswana",
  "Zimbabwe",
  "Zambia",
  "All Destinations",
];

const interests = [
  "Game Drives",
  "Walking Safaris",
  "Photography",
  "Water Activities",
  "Cultural Experiences",
  "Bird Watching",
  "Family Safari",
  "Honeymoon",
];

const steps = [
  { id: 1, title: "Destination", icon: MapPin },
  { id: 2, title: "Dates", icon: Calendar },
  { id: 3, title: "Travelers", icon: Users },
  { id: 4, title: "Budget", icon: DollarSign },
  { id: 5, title: "Interests", icon: Sparkles },
  { id: 6, title: "Details", icon: Users },
];

interface FormData {
  destination: string;
  startDate: string;
  endDate: string;
  flexible: boolean;
  adults: number;
  children: number;
  budgetMin: number;
  budgetMax: number;
  interests: string[];
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

export function LeadForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    destination: "",
    startDate: "",
    endDate: "",
    flexible: false,
    adults: 2,
    children: 0,
    budgetMin: 5000,
    budgetMax: 15000,
    interests: [],
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleNext = () => {
    if (currentStep < 6) setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSubmit = () => {
    console.log("Form submitted:", formData);
    // Handle form submission
    setIsOpen(false);
    setCurrentStep(1);
  };

  return (
    <section className="section-padding bg-primary">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-cream mb-4">
              Ready to Start Your Safari Journey?
            </h2>
            <p className="text-cream/70 max-w-2xl mx-auto mb-8">
              Tell us about your dream safari and our expert travel designers
              will create a personalized itinerary just for you.
            </p>

            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent-orange text-primary font-semibold rounded-full px-10 py-6 text-lg"
                >
                  Start Planning Your Safari
                </Button>
              </DialogTrigger>

              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="font-serif text-primary text-2xl">
                    Plan Your Safari
                  </DialogTitle>
                </DialogHeader>

                {/* Progress Steps */}
                <div className="flex justify-between mb-8 mt-4">
                  {steps.map((step) => (
                    <div
                      key={step.id}
                      className={cn(
                        "flex flex-col items-center gap-2",
                        currentStep >= step.id
                          ? "text-accent"
                          : "text-muted-foreground"
                      )}
                    >
                      <div
                        className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                          currentStep >= step.id
                            ? "bg-accent text-primary"
                            : "bg-soft-grey"
                        )}
                      >
                        <step.icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs hidden sm:block">
                        {step.title}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Form Steps */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="min-h-[300px]"
                  >
                    {/* Step 1: Destination */}
                    {currentStep === 1 && (
                      <div className="space-y-4">
                        <h3 className="font-serif text-primary text-xl mb-4">
                          Where would you like to go?
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          {destinations.map((dest) => (
                            <button
                              key={dest}
                              onClick={() =>
                                setFormData({ ...formData, destination: dest })
                              }
                              className={cn(
                                "p-4 rounded-lg border-2 transition-all text-left",
                                formData.destination === dest
                                  ? "border-accent bg-accent/10"
                                  : "border-soft-grey hover:border-accent/50"
                              )}
                            >
                              <span className="font-medium text-primary">
                                {dest}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Step 2: Dates */}
                    {currentStep === 2 && (
                      <div className="space-y-4">
                        <h3 className="font-serif text-primary text-xl mb-4">
                          When would you like to travel?
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="startDate">Start Date</Label>
                            <Input
                              id="startDate"
                              type="date"
                              value={formData.startDate}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  startDate: e.target.value,
                                })
                              }
                            />
                          </div>
                          <div>
                            <Label htmlFor="endDate">End Date</Label>
                            <Input
                              id="endDate"
                              type="date"
                              value={formData.endDate}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  endDate: e.target.value,
                                })
                              }
                            />
                          </div>
                        </div>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.flexible}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                flexible: e.target.checked,
                              })
                            }
                            className="rounded border-soft-grey"
                          />
                          <span className="text-sm text-muted-foreground">
                            My dates are flexible
                          </span>
                        </label>
                      </div>
                    )}

                    {/* Step 3: Travelers */}
                    {currentStep === 3 && (
                      <div className="space-y-6">
                        <h3 className="font-serif text-primary text-xl mb-4">
                          Who&apos;s traveling?
                        </h3>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <Label>Adults</Label>
                            <div className="flex items-center gap-4">
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() =>
                                  setFormData({
                                    ...formData,
                                    adults: Math.max(1, formData.adults - 1),
                                  })
                                }
                              >
                                -
                              </Button>
                              <span className="w-8 text-center font-medium">
                                {formData.adults}
                              </span>
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() =>
                                  setFormData({
                                    ...formData,
                                    adults: formData.adults + 1,
                                  })
                                }
                              >
                                +
                              </Button>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <Label>Children (under 12)</Label>
                            <div className="flex items-center gap-4">
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() =>
                                  setFormData({
                                    ...formData,
                                    children: Math.max(0, formData.children - 1),
                                  })
                                }
                              >
                                -
                              </Button>
                              <span className="w-8 text-center font-medium">
                                {formData.children}
                              </span>
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() =>
                                  setFormData({
                                    ...formData,
                                    children: formData.children + 1,
                                  })
                                }
                              >
                                +
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 4: Budget */}
                    {currentStep === 4 && (
                      <div className="space-y-6">
                        <h3 className="font-serif text-primary text-xl mb-4">
                          What&apos;s your budget per person?
                        </h3>
                        <div className="space-y-8">
                          <div>
                            <div className="flex justify-between mb-4">
                              <span className="text-muted-foreground">
                                ${formData.budgetMin.toLocaleString()}
                              </span>
                              <span className="text-muted-foreground">
                                ${formData.budgetMax.toLocaleString()}
                              </span>
                            </div>
                            <Slider
                              defaultValue={[formData.budgetMin, formData.budgetMax]}
                              min={2000}
                              max={30000}
                              step={1000}
                              onValueChange={(value) =>
                                setFormData({
                                  ...formData,
                                  budgetMin: value[0],
                                  budgetMax: value[1],
                                })
                              }
                            />
                          </div>
                          <p className="text-sm text-muted-foreground">
                            This helps us tailor experiences to your preferences.
                            Prices are per person for the entire trip.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Step 5: Interests */}
                    {currentStep === 5 && (
                      <div className="space-y-4">
                        <h3 className="font-serif text-primary text-xl mb-4">
                          What interests you most?
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                          {interests.map((interest) => (
                            <button
                              key={interest}
                              onClick={() => toggleInterest(interest)}
                              className={cn(
                                "p-3 rounded-lg border-2 transition-all text-left text-sm",
                                formData.interests.includes(interest)
                                  ? "border-accent bg-accent/10"
                                  : "border-soft-grey hover:border-accent/50"
                              )}
                            >
                              {interest}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Step 6: Contact Details */}
                    {currentStep === 6 && (
                      <div className="space-y-4">
                        <h3 className="font-serif text-primary text-xl mb-4">
                          Your Contact Details
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="firstName">First Name</Label>
                            <Input
                              id="firstName"
                              value={formData.firstName}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  firstName: e.target.value,
                                })
                              }
                            />
                          </div>
                          <div>
                            <Label htmlFor="lastName">Last Name</Label>
                            <Input
                              id="lastName"
                              value={formData.lastName}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  lastName: e.target.value,
                                })
                              }
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                email: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                phone: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div>
                          <Label htmlFor="message">
                            Anything else you&apos;d like us to know?
                          </Label>
                          <Textarea
                            id="message"
                            value={formData.message}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                message: e.target.value,
                              })
                            }
                            rows={3}
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                  <Button
                    variant="outline"
                    onClick={handlePrev}
                    disabled={currentStep === 1}
                    className="gap-2"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </Button>

                  {currentStep < 6 ? (
                    <Button
                      onClick={handleNext}
                      className="bg-accent hover:bg-accent-orange text-primary gap-2"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  ) : (
                    <Button
                      onClick={handleSubmit}
                      className="bg-accent hover:bg-accent-orange text-primary"
                    >
                      Submit Enquiry
                    </Button>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
