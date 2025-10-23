"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Aperture, Award, Building2, Calendar, Camera, DollarSign, Heart, ImageIcon, MessageCircle, Sparkles, Star, TrendingUp, User } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="PhotoFolio"
          button={{
            text: "Get In Touch",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Capturing Life's Beautiful Moments"
          description="Professional photography services for weddings, portraits, events, and more. Creating timeless memories with artistic vision."
          tag="Portfolio"
          tagIcon={Camera}
          buttons={[
            {
              text: "View Portfolio",
              href: "feature"
            },
            {
              text: "Book Session",
              href: "contact"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/7205899/pexels-photo-7205899.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Professional photographer in studio"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Visual Storyteller"
          description={[
            "With over 8 years of experience, I specialize in capturing authentic emotions and creating stunning visual narratives.",
            "From intimate weddings to corporate headshots, I bring passion and creativity to every shoot, ensuring each image tells your unique story."
          ]}
          buttons={[
            {
              text: "Learn More",
              href: "about"
            }
          ]}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardTwo
          title="Photography Services"
          description="Comprehensive photography services tailored to capture your special moments with artistic excellence"
          tag="Services"
          tagIcon={Aperture}
          features={[
            {
              title: "Wedding Photography",
              description: "Document your special day with romantic, timeless imagery that captures every precious moment",
              icon: Heart,
              button: {
                text: "View Weddings",
                href: "portfolio"
              }
            },
            {
              title: "Portrait Sessions",
              description: "Professional headshots and personal portraits that showcase your personality and style",
              icon: User,
              button: {
                text: "See Portraits",
                href: "portfolio"
              }
            },
            {
              title: "Event Photography",
              description: "Corporate events, parties, and celebrations captured with energy and professionalism",
              icon: Calendar,
              button: {
                text: "View Events",
                href: "portfolio"
              }
            },
            {
              title: "Commercial Photography",
              description: "Product and brand photography that elevates your business with stunning visuals",
              icon: Building2,
              button: {
                text: "See Commercial",
                href: "portfolio"
              }
            }
          ]}
        />
      </div>

      <div id="product" data-section="product">
        <ProductCardOne
          title="Portfolio Highlights"
          description="A curated selection of my finest work showcasing diverse photography styles and techniques"
          tag="Gallery"
          tagIcon={ImageIcon}
          products={[
            {
              id: "1",
              name: "Golden Hour Wedding",
              price: "2023",
              imageSrc: "https://images.pexels.com/photos/34351933/pexels-photo-34351933.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Wedding photography golden hour"
            },
            {
              id: "2",
              name: "Executive Portrait",
              price: "2024",
              imageSrc: "https://images.pexels.com/photos/1197132/pexels-photo-1197132.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Professional executive portrait"
            },
            {
              id: "3",
              name: "Mountain Landscape",
              price: "2023",
              imageSrc: "https://images.pexels.com/photos/34402264/pexels-photo-34402264.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Mountain landscape photography"
            },
            {
              id: "4",
              name: "Fashion Editorial",
              price: "2024",
              imageSrc: "https://images.pexels.com/photos/34352584/pexels-photo-34352584.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Fashion photography editorial"
            },
            {
              id: "5",
              name: "Corporate Event",
              price: "2024",
              imageSrc: "https://images.pexels.com/photos/574011/pexels-photo-574011.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Corporate event photography"
            },
            {
              id: "6",
              name: "Street Photography",
              price: "2023",
              imageSrc: "https://images.pexels.com/photos/34391299/pexels-photo-34391299.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Urban street photography"
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardTwo
          title="Photography Packages"
          description="Choose the perfect package for your photography needs with transparent pricing"
          tag="Pricing"
          tagIcon={DollarSign}
          plans={[
            {
              id: "essential",
              badge: "Most Popular",
              badgeIcon: Sparkles,
              price: "$299",
              subtitle: "Perfect for portrait sessions and small events",
              buttons: [
                {
                  text: "Book Now",
                  href: "contact"
                },
                {
                  text: "Learn More",
                  href: "pricing"
                }
              ],
              features: [
                "2-hour photo session",
                "20 edited high-resolution images",
                "Online gallery access",
                "Print release included"
              ]
            },
            {
              id: "premium",
              badge: "Best Value",
              badgeIcon: Award,
              price: "$599",
              subtitle: "Comprehensive coverage for weddings and events",
              buttons: [
                {
                  text: "Book Now",
                  href: "contact"
                },
                {
                  text: "View Details",
                  href: "pricing"
                }
              ],
              features: [
                "Full day coverage (8 hours)",
                "100+ edited high-resolution images",
                "Engagement session included",
                "USB drive with all images",
                "Print release and licensing"
              ]
            }
          ]}
        />
      </div>

      <div id="metric" data-section="metric">
        <MetricCardThree
          title="Photography Achievements"
          description="Years of experience capturing precious moments and building lasting relationships"
          tag="Stats"
          tagIcon={TrendingUp}
          metrics={[
            {
              id: "1",
              icon: Camera,
              title: "Photos Captured",
              value: "50,000+"
            },
            {
              id: "2",
              icon: Heart,
              title: "Happy Couples",
              value: "200+"
            },
            {
              id: "3",
              icon: Award,
              title: "Years Experience",
              value: "8"
            },
            {
              id: "4",
              icon: Star,
              title: "Client Rating",
              value: "5.0"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardTwo
          title="Client Reviews"
          description="What my clients say about their photography experience"
          tag="Testimonials"
          tagIcon={MessageCircle}
          testimonials={[
            {
              id: "1",
              name: "Sarah & Michael Johnson",
              role: "Wedding Clients",
              testimonial: "Absolutely incredible work! The photos captured every emotion and detail of our special day perfectly. Professional, creative, and a joy to work with.",
              imageSrc: "https://images.pexels.com/photos/2395824/pexels-photo-2395824.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sarah & Michael Johnson"
            },
            {
              id: "2",
              name: "David Chen",
              role: "Corporate Client",
              testimonial: "Outstanding professional headshots that really elevated my business image. Great attention to detail and made the whole process comfortable and efficient.",
              imageSrc: "https://images.pexels.com/photos/3777565/pexels-photo-3777565.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "David Chen"
            },
            {
              id: "3",
              name: "The Martinez Family",
              role: "Portrait Session",
              testimonial: "Such a wonderful family portrait session! Great with kids and captured beautiful natural moments. The photos are treasures we'll have forever.",
              imageSrc: "https://images.pexels.com/photos/7415122/pexels-photo-7415122.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "The Martinez Family"
            },
            {
              id: "4",
              name: "Rebecca Thompson",
              role: "Event Photography",
              testimonial: "Fantastic coverage of our corporate event. Captured all the key moments and the energy of the evening. Highly professional and delivers exceptional results.",
              imageSrc: "https://images.pexels.com/photos/789822/pexels-photo-789822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Rebecca Thompson"
            },
            {
              id: "5",
              name: "James & Lisa Parker",
              role: "Engagement Session",
              testimonial: "Made our engagement session so fun and relaxed! The photos are stunning and really capture our personalities. Can't wait to work together for the wedding!",
              imageSrc: "https://images.pexels.com/photos/16110144/pexels-photo-16110144.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "James & Lisa Parker"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about booking and working with me"
          faqs={[
            {
              id: "1",
              title: "How far in advance should I book?",
              content: "I recommend booking 3-6 months in advance for weddings and 2-4 weeks for portrait sessions. Popular dates fill up quickly, especially during peak season."
            },
            {
              id: "2",
              title: "What's included in the session?",
              content: "All sessions include professional editing, high-resolution digital images, an online gallery for easy sharing, and print release rights. Specific deliverables vary by package."
            },
            {
              id: "3",
              title: "Do you travel for shoots?",
              content: "Yes! I love destination weddings and shoots. Travel fees may apply depending on the location. Let's discuss your vision and I'll provide a custom quote."
            },
            {
              id: "4",
              title: "How long until I receive my photos?",
              content: "Turnaround time is typically 2-3 weeks for portrait sessions and 4-6 weeks for weddings. Rush delivery is available for an additional fee if needed."
            },
            {
              id: "5",
              title: "Can I purchase additional prints?",
              content: "Absolutely! I offer professional printing services or you can print independently. All packages include print release rights so you have full flexibility."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Let's Create Something Beautiful Together"
          description="Ready to capture your special moments? Get in touch to discuss your photography needs and let's bring your vision to life."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Email Address",
              required: true
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone Number",
              required: false
            },
            {
              name: "event_type",
              type: "text",
              placeholder: "Event Type (Wedding, Portrait, etc.)",
              required: true
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell me about your photography vision, event details, and any specific requirements...",
            rows: 5,
            required: true
          }}
          buttonText="Send Inquiry"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Services",
              items: [
                {
                  label: "Wedding Photography",
                  href: "feature"
                },
                {
                  label: "Portrait Sessions",
                  href: "feature"
                },
                {
                  label: "Event Photography",
                  href: "feature"
                },
                {
                  label: "Commercial Photography",
                  href: "feature"
                }
              ]
            },
            {
              title: "Portfolio",
              items: [
                {
                  label: "Recent Work",
                  href: "product"
                },
                {
                  label: "Wedding Gallery",
                  href: "product"
                },
                {
                  label: "Portrait Gallery",
                  href: "product"
                },
                {
                  label: "Event Gallery",
                  href: "product"
                }
              ]
            },
            {
              title: "Information",
              items: [
                {
                  label: "About Me",
                  href: "about"
                },
                {
                  label: "Pricing",
                  href: "pricing"
                },
                {
                  label: "FAQ",
                  href: "faq"
                },
                {
                  label: "Contact",
                  href: "contact"
                }
              ]
            }
          ]}
          copyrightText="© 2025 PhotoFolio Photography. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}