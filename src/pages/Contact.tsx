import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppBrandIcon } from "@/components/icons/WhatsAppBrandIcon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit phone number"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000, "Message is too long"),
});

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const validatedData = contactSchema.parse(formData);

      // Create WhatsApp message
      const whatsappMessage = encodeURIComponent(
        `Hi, I'm ${validatedData.name}.\n\nPhone: ${validatedData.phone}\n\nMessage: ${validatedData.message}`
      );

      // Open WhatsApp
      window.open(`https://wa.me/919500750704?text=${whatsappMessage}`, "_blank");

      toast({
        title: "Redirecting to WhatsApp",
        description: "You'll be connected with us shortly!",
      });

      setFormData({ name: "", phone: "", message: "" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Please check your inputs",
          description: error.errors[0].message,
          variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Shastik Web Solutions - Website Developer in Salem & Elampillai</title>
        <meta
          name="description"
          content="Get in touch with Shastik Web Solutions for website design in Salem & Elampillai. Call, WhatsApp, or fill our contact form. Free consultation available!"
        />
        <meta
          name="keywords"
          content="Contact website developer Salem, Web design inquiry Elampillai, Business website quote Tamil Nadu"
        />
        <link rel="canonical" href="https://shastikweb.com/contact" />
      </Helmet>

      <main>
        {/* Hero Section */}
        <section className="gradient-hero py-16 md:py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-heading font-bold text-3xl md:text-5xl text-primary-foreground mb-4">
              Contact Us
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
              Ready to get started? Let's discuss your website project. Free consultation!
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div>
                <span className="text-primary font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
                <h2 className="font-heading font-bold text-3xl text-foreground mt-2 mb-6">
                  Let's Build Your Website Together
                </h2>
                <p className="text-muted-foreground mb-8">
                  Have a question or ready to start your project? Reach out through any of these channels. I typically respond within 2-4 hours.
                </p>

                {/* Contact Methods */}
                <div className="space-y-4 mb-8">
                  <a
                    href="https://wa.me/919500750704"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 bg-card p-4 rounded-xl border border-border hover:border-primary/20 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center">
                      <WhatsAppBrandIcon className="w-12 h-12" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground group-hover:text-primary transition-colors">WhatsApp Chat</p>
                      <p className="text-muted-foreground text-sm">+91 95007 50704</p>
                    </div>
                  </a>

                  <a
                    href="tel:+919500750704"
                    className="flex items-center gap-4 bg-card p-4 rounded-xl border border-border hover:border-primary/20 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-lg gradient-hero flex items-center justify-center">
                      <Phone className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground group-hover:text-primary transition-colors">Phone Call</p>
                      <p className="text-muted-foreground text-sm">+91 95007 50704</p>
                    </div>
                  </a>

                  {/* <a
                    href="mailto:hello@shastikweb.com"
                    className="flex items-center gap-4 bg-card p-4 rounded-xl border border-border hover:border-primary/20 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center">
                      <Mail className="w-6 h-6 text-accent-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground group-hover:text-primary transition-colors">Email</p>
                      <p className="text-muted-foreground text-sm">hello@shastikweb.com</p>
                    </div>
                  </a> */}
                </div>

                {/* Additional Info */}
                <div className="bg-muted/50 rounded-xl p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <MapPin className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Location</p>
                      <p className="text-muted-foreground text-sm">Salem & Elampillai, Tamil Nadu, India</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Business Hours</p>
                      <p className="text-muted-foreground text-sm">Mon - Sat: 9:00 AM - 7:00 PM</p>
                    </div>
                  </div>
                </div>

                {/* Service Areas */}
                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Serving:</strong> Salem, Elampillai & nearby areas in Tamil Nadu
                  </p>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <div className="bg-card rounded-2xl p-6 md:p-8 shadow-card border border-border">
                  <h3 className="font-heading font-bold text-xl text-foreground mb-2">
                    Send Us a Message
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6">
                    Fill out the form below and we'll get back to you soon.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Your Name *
                      </label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        maxLength={100}
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                        Phone Number *
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter your 10-digit phone number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        maxLength={10}
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                        Your Message *
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your website requirements..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        rows={4}
                        maxLength={1000}
                      />
                    </div>

                    <Button
                      type="submit"
                      variant="default"
                      size="lg"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      <Send className="w-4 h-4" />
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>

                  <p className="text-center text-muted-foreground text-xs mt-4">
                    By submitting, you'll be redirected to WhatsApp to complete your message.
                  </p>
                </div>

                {/* Quick CTA */}
                <div className="mt-6 bg-muted/50 rounded-xl p-6 text-center">
                  <p className="text-foreground font-medium mb-3">Prefer a quick chat?</p>
                  <a
                    href="https://wa.me/919500750704?text=Hi%2C%20I%20need%20a%20website%20for%20my%20business"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="whatsapp" size="lg">
                      <WhatsAppIcon className="w-5 h-5" />
                      Chat on WhatsApp
                    </Button>
                  </a>
                </div>
              </div>
            </div>

            {/* Google Map */}
            <div className="mt-16">
              <div className="rounded-2xl overflow-hidden shadow-card border border-border h-80">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125322.14938057629!2d78.02905381640625!3d11.664325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babf1ccef5f2527%3A0xf8b8e2e22c1bb693!2sSalem%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1703318400000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Shastik Web Solutions Location - Salem, Tamil Nadu"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Contact;
