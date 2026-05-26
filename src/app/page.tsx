"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Beef, Car, CookingPot, Sun, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="compact"
        sizing="mediumLarge"
        background="circleGradient"
        cardStyle="solid"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Menu",
          id: "#signature-dishes",
        },
        {
          name: "The Experience",
          id: "#the-experience",
        },
        {
          name: "Reviews",
          id: "#customer-reviews",
        },
        {
          name: "Why Us",
          id: "#why-baobab",
        },
        {
          name: "Reserve",
          id: "#reservation",
        },
        {
          name: "Contact",
          id: "#contact-us",
        },
      ]}
      brandName="Baobab"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-animated-grid",
      }}
      title="Authentic Ghanaian Dining, Reimagined."
      description="Experience rich traditional flavors, generous portions, and the warm atmosphere that makes Baobab one of Accra’s most loved local restaurants."
      tag="⭐ 4.0 Rating - \"Very tasty food and nice environment\""
      buttons={[
        {
          text: "Reserve a Table",
          href: "#reservation",
        },
        {
          text: "Order Online",
          href: "#",
        },
      ]}
      carouselItems={[
        {
          id: "hero-carousel-1",
          videoSrc: "http://img.b2bpic.net/free-photo/african-people-getting-some-street-food_23-2149004367.jpg?_wi=1",
          imageAlt: "Traditional Fufu pounding",
          imageSrc: "http://img.b2bpic.net/free-photo/african-people-getting-some-street-food_23-2149004367.jpg?_wi=2",
        },
        {
          id: "hero-carousel-2",
          videoSrc: "http://img.b2bpic.net/free-photo/photorealistic-wild-tuna-day-celebration_23-2151307874.jpg?_wi=1",
          imageAlt: "Fresh Tilapia grilling",
          imageSrc: "http://img.b2bpic.net/free-photo/photorealistic-wild-tuna-day-celebration_23-2151307874.jpg?_wi=2",
        },
        {
          id: "hero-carousel-3",
          videoSrc: "http://img.b2bpic.net/free-photo/portrait-woman-with-delicious-dish-poutine_23-2149486061.jpg?_wi=1",
          imageAlt: "Palm nut soup pouring",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-with-delicious-dish-poutine_23-2149486061.jpg?_wi=2",
        },
        {
          id: "hero-carousel-4",
          videoSrc: "http://img.b2bpic.net/free-photo/tables-chairs-restaurant_1339-2605.jpg?_wi=1",
          imageAlt: "Warm open-air restaurant seating",
          imageSrc: "http://img.b2bpic.net/free-photo/tables-chairs-restaurant_1339-2605.jpg?_wi=2",
        },
        {
          id: "hero-carousel-5",
          videoSrc: "http://img.b2bpic.net/free-photo/medium-shot-family-sitting-table_23-2149160266.jpg?_wi=1",
          imageAlt: "Family dining in a traditional setting",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-family-sitting-table_23-2149160266.jpg?_wi=2",
        },
        {
          id: "hero-carousel-6",
          videoSrc: "http://img.b2bpic.net/free-photo/traditional-indian-dish-with-rice-chicken-close-up_23-2148294955.jpg?_wi=1",
          imageAlt: "Delicious Jollof rice and chicken",
          imageSrc: "http://img.b2bpic.net/free-photo/traditional-indian-dish-with-rice-chicken-close-up_23-2148294955.jpg?_wi=2",
        },
      ]}
      autoPlay={true}
      autoPlayInterval={5000}
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "161+ Reviews",
        "Loved for Authentic Ghanaian Dishes",
        "Popular Weekend Spot",
        "Open-Air Dining Experience",
        "\"Tasted very homemade.\"",
        "\"Generous and flavorful servings.\"",
        "\"Clearly a popular spot.\"",
      ]}
      title="More Than Just a Meal"
      description="Our customers consistently praise us for delivering an unforgettable taste of Ghana. Loved for its homemade flavors and vibrant atmosphere, Baobab is truly a community favorite."
      speed={60}
      showCard={false}
    />
  </div>

  <div id="signature-dishes" data-section="signature-dishes">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "dish-1",
          name: "Fufu & Light Soup",
          price: "GHS 45",
          variant: "Most Loved",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-meat-soup-inside-little-plate-cutting-board-dark-surface_140725-154885.jpg",
          imageAlt: "Fufu with clear light soup",
        },
        {
          id: "dish-2",
          name: "Banku & Tilapia",
          price: "GHS 55",
          variant: "Spicy & Flavorful",
          imageSrc: "http://img.b2bpic.net/free-photo/grilled-chicken-leg-sliced-radish-white-plate_114579-69594.jpg",
          imageAlt: "Banku with grilled tilapia",
        },
        {
          id: "dish-3",
          name: "Omo Tuo",
          price: "GHS 40",
          variant: "Comforting Classic",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-arrangement-delicious-indonesian-bakso_23-2148933322.jpg",
          imageAlt: "Omo Tuo with peanut soup",
        },
        {
          id: "dish-4",
          name: "Groundnut Soup",
          price: "GHS 38",
          variant: "Rich & Creamy",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-from-afar-plate-with-food-brown-plate-with-mushrooms-potatoes-grey-table_140725-118650.jpg",
          imageAlt: "Groundnut soup in a clay bowl",
        },
        {
          id: "dish-5",
          name: "Jollof & Chicken",
          price: "GHS 50",
          variant: "Weekend Special",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-rice-meal-with-green-tomato-chicken-cutlery-set-salt-garlic-tomatoes-blue-table_140725-130569.jpg",
          imageAlt: "Jollof rice with grilled chicken",
        },
        {
          id: "dish-6",
          name: "Okro Stew",
          price: "GHS 42",
          variant: "Savory & Hearty",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-food-table_23-2150853976.jpg",
          imageAlt: "Okro stew with seafood",
        },
      ]}
      title="Signature Ghanaian Dishes"
      description="Savor the rich, authentic flavors of Ghana with our most beloved traditional meals, prepared with passion and served with generous portions."
    />
  </div>

  <div id="the-experience" data-section="the-experience">
      <MediaAbout
      useInvertedBackground={true}
      title="The Baobab Experience"
      description="Baobab is where authentic Ghanaian flavors meet a relaxed modern atmosphere. From the rich aroma of groundnut soup to the comforting taste of handmade fufu, every meal feels like home. We invite you to gather with family and friends and create lasting memories in our calm, open-air setting."
      imageSrc="http://img.b2bpic.net/free-photo/friendly-afro-man-traditional-yellow-clothes-restaurant_627829-1132.jpg"
      imageAlt="Elegant interior of Baobab Traditional Restaurant"
    />
  </div>

  <div id="customer-reviews" data-section="customer-reviews">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="“Food tasted very homemade and was served quickly. A truly authentic Ghanaian experience!”"
      rating={5}
      author="Kwaku K."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/business-happy-african-american-person_1303-2104.jpg",
          alt: "Kwaku K.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-with-curly-hair-sitting-cafe_273609-16376.jpg",
          alt: "Angela A.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-woman-with-afro-hairstyle_23-2150908566.jpg",
          alt: "Rose W.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/stylish-young-man-sitting-cafe_273609-14791.jpg",
          alt: "David M.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-happy-dark-skinned-female-with-curly-bushy-afro-hairstyle-rests-cafe_273609-2873.jpg",
          alt: "Happy customer smiling",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="why-baobab" data-section="why-baobab">
      <FeatureHoverPattern
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          icon: CookingPot,
          title: "Authentic Traditional Recipes",
          description: "Savor dishes crafted with generations-old Ghanaian recipes, bringing you a true taste of home.",
        },
        {
          icon: Sun,
          title: "Open-Air Relaxing Atmosphere",
          description: "Dine under the skies in our serene, open-air setting, perfect for a calm and enjoyable meal.",
        },
        {
          icon: Users,
          title: "Family & Group Friendly",
          description: "An ideal spot for family gatherings, group celebrations, or a cozy meal with loved ones.",
        },
        {
          icon: Beef,
          title: "Generous Portions",
          description: "Enjoy wholesome, hearty meals with generous servings that will leave you fully satisfied.",
        },
        {
          icon: Car,
          title: "Dine-In, Takeaway & Delivery",
          description: "Experience Baobab wherever you are – enjoy our food dine-in, as takeaway, or delivered to your door.",
        },
      ]}
      title="Why Our Guests Love Baobab"
      description="Discover the unique elements that make Baobab Traditional Restaurant a beloved destination for authentic Ghanaian dining and memorable experiences."
    />
  </div>

  <div id="reservation" data-section="reservation">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Reserve Your Table"
      description="Plan your visit to Baobab. Whether it's a family dinner or a weekend celebration, our tables fill up quickly. Book now to secure your spot and experience authentic Ghanaian hospitality. We are open daily until 8 PM. Find us at Boundary Rd, Accra or call us at 059 980 5869."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number",
          required: true,
        },
        {
          name: "guests",
          type: "number",
          placeholder: "Number of Guests",
          required: true,
        },
        {
          name: "date",
          type: "date",
          placeholder: "Date",
          required: true,
        },
        {
          name: "time",
          type: "time",
          placeholder: "Time",
          required: true,
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/african-american-young-woman-using-smart-phone-luxury-restaurant_23-2147936113.jpg"
      imageAlt="Baobab Traditional Restaurant exterior"
      mediaAnimation="blur-reveal"
      mediaPosition="right"
      buttonText="Confirm Reservation"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoSrc="http://img.b2bpic.net/free-vector/natural-tree-logo-icon-herbal-life-concept_1017-50494.jpg"
      logoAlt="Baobab Restaurant Logo"
      logoText="Baobab"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
