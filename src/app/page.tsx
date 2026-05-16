"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Facebook, Instagram, Linkedin } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeLargeTitles"
        background="none"
        cardStyle="solid"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Listings",
          id: "listings",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="DEJA PULLEY"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Helping You Find More Than Just a Home"
      description="Your lifestyle, your legacy. Experience a bespoke real estate journey tailored to your unique vision and aspirations."
      testimonials={[
        {
          name: "James & Elena V.",
          handle: "@elena_v",
          testimonial: "Deja made our dream a reality. Her warmth and expertise made the entire luxury home-buying experience seamless.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-real-estate-agent-working_23-2150322086.jpg?_wi=1",
        },
        {
          name: "Marcus S.",
          handle: "@marcus_s",
          testimonial: "A truly premium service. Deja goes beyond the transactional, focusing on what makes a house a home.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-confident-businesswoman-wearing-formal-suit-standing-with-arms-folded_74855-10328.jpg?_wi=1",
        },
        {
          name: "Sarah P.",
          handle: "@sarah_p",
          testimonial: "Professional, elegant, and deeply personal. I wouldn't trust anyone else with my real estate journey.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-successful-businessman-posing-outside_74855-2003.jpg?_wi=1",
        },
        {
          name: "David L.",
          handle: "@david_l",
          testimonial: "Exceptional market knowledge and a keen eye for detail. A class act.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/confident-african-american-businessman-black-classic-jacket-isolated-dark-background_613910-17869.jpg?_wi=1",
        },
        {
          name: "Sophia R.",
          handle: "@sophia_r",
          testimonial: "The best decision I made for my property acquisition. Flawless communication.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/sensual-blond-female-dressed-purple-jacket-isolated-dark-grey-background_613910-141.jpg?_wi=1",
        },
      ]}
      buttons={[
        {
          text: "View Listings",
          href: "#listings",
        },
        {
          text: "Work With Deja",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/blurry-view-white-armchairs_1203-1504.jpg"
      imageAlt="Cinematic luxury home tour"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/happy-business-partners-reading-news-tablet-computer-outdoors_1262-12345.jpg",
          alt: "Client avatar 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/handshake-with-smiling-businessman_23-2147708181.jpg",
          alt: "Client avatar 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/male-real-estate-agent-doing-business-showing-house-potential-buying-couple_23-2150164715.jpg",
          alt: "Client avatar 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cheerful-professional-partners-posing-photo-smiling-looking-camera-african-american-successful-office-employer-caucasian-businesswoman-taking-selfie-teamwork-business-concept_74855-6842.jpg",
          alt: "Client avatar 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-positive-businesswoman_1098-3531.jpg",
          alt: "Client avatar 5",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Meet Deja Pulley"
      description="I believe that buying or selling a home is about more than a price point—it's about the life you'll lead in it. With a foundation of trust, clear communication, and a passion for architectural beauty, I guide my clients through one of life's most significant milestones with grace and professionalism."
      imageSrc="http://img.b2bpic.net/free-photo/front-view-smiley-woman-cozy-office_23-2149739353.jpg"
      imageAlt="Deja Pulley professional portrait"
    />
  </div>

  <div id="lifestyle" data-section="lifestyle">
      <FeatureCardSix
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Market Insights",
          description: "Expert analysis on current luxury real estate trends to help you make informed decisions.",
          imageSrc: "http://img.b2bpic.net/free-photo/person-doing-house-tour-online_23-2151050255.jpg",
          imageAlt: "Market insights video",
        },
        {
          title: "Behind the Scenes",
          description: "An intimate look into the daily life of navigating the luxury market.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-confident-stylish-businesswoman-with-laptop-coffee-go-thoughtfully-looking-aside-city-street_574295-2589.jpg",
          imageAlt: "Behind the scenes lifestyle content",
        },
        {
          title: "Design Aesthetics",
          description: "Sharing the finest interior details and design trends in luxury living.",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-female-with-tablet-couch_23-2148415950.jpg",
          imageAlt: "Design aesthetic content",
        },
      ]}
      title="Curated Lifestyle"
      description="Beyond the keys—discover market insights, behind-the-scenes glimpses, and the high-end lifestyle that defines the communities I serve."
    />
  </div>

  <div id="listings" data-section="listings">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="asymmetric-60-wide-40-narrow"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "The Modern Villa",
          price: "$4,250,000",
          imageSrc: "http://img.b2bpic.net/free-photo/outdoor-swimming-pool-with-umbrella-chair-lounge-around-there-leisure-travel_74190-7877.jpg",
        },
        {
          id: "2",
          name: "Coastal Oasis",
          price: "$3,800,000",
          imageSrc: "http://img.b2bpic.net/free-photo/brutalist-inspiration-architecture-background_23-2149162886.jpg",
        },
        {
          id: "3",
          name: "Urban Skyline Penthouse",
          price: "$5,100,000",
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-hotel-suite-with-modern-elegance-comfort-generated-by-ai_188544-21265.jpg",
        },
        {
          id: "4",
          name: "Hillside Estate",
          price: "$6,500,000",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-young-woman-stairs_23-2149204468.jpg",
        },
        {
          id: "5",
          name: "Modern Art Deco Home",
          price: "$2,900,000",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-posing-outdoors_23-2149462182.jpg",
        },
        {
          id: "6",
          name: "Architectural Retreat",
          price: "$4,700,000",
          imageSrc: "http://img.b2bpic.net/free-photo/teenager-light-movie-projector_23-2149377394.jpg",
        },
      ]}
      title="Featured Collections"
      description="A curated portfolio of refined estates, modern masterpieces, and coastal gems."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "James V.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-real-estate-agent-working_23-2150322086.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Elena V.",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-confident-businesswoman-wearing-formal-suit-standing-with-arms-folded_74855-10328.jpg?_wi=2",
        },
        {
          id: "3",
          name: "Marcus S.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-successful-businessman-posing-outside_74855-2003.jpg?_wi=2",
        },
        {
          id: "4",
          name: "Sarah P.",
          imageSrc: "http://img.b2bpic.net/free-photo/confident-african-american-businessman-black-classic-jacket-isolated-dark-background_613910-17869.jpg?_wi=2",
        },
        {
          id: "5",
          name: "David L.",
          imageSrc: "http://img.b2bpic.net/free-photo/sensual-blond-female-dressed-purple-jacket-isolated-dark-grey-background_613910-141.jpg?_wi=2",
        },
      ]}
      cardTitle="Client Experiences"
      cardTag="Testimonials"
      cardAnimation="opacity"
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "LuxeLife Magazine",
        "Modern Real Estate Daily",
        "Architectural Digest",
        "Luxury Realty Today",
        "Elite Living",
        "Coastal Design Monthly",
        "Urban Living Magazine",
      ]}
      title="As Featured In"
      description="Connecting with our audience beyond the local market."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Let's Connect"
      title="Start Your Journey"
      description="Whether buying or selling, your bespoke real estate experience begins with a conversation. Reach out to discuss your goals."
      imageSrc="http://img.b2bpic.net/free-photo/ai-generated-modern-styled-entryway_23-2150692137.jpg"
      mediaAnimation="slide-up"
      mediaPosition="right"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="DEJA PULLEY"
      copyrightText="© 2025 Deja Pulley Realty. All rights reserved."
      socialLinks={[
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
        {
          icon: Linkedin,
          href: "#",
          ariaLabel: "LinkedIn",
        },
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
