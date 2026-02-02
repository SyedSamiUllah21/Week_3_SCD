import Image from "next/image";
import { FaFacebookF, FaYoutube, FaLinkedinIn } from "react-icons/fa";
import { RxRulerSquare } from "react-icons/rx";
import { FaFirstAid, FaCogs } from "react-icons/fa";
import ServiceCard from "@/components/ServiceCard";
import SectionHeader from "@/components/SectionHeader";
import SocialIcon from "@/components/SocialIcon";
import Button from "@/components/Button";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050520] text-white font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-4 sm:px-6 md:px-12 py-4 sm:py-6 max-w-7xl mx-auto">
        <div className="text-base sm:text-lg font-medium tracking-wide">NEXT JS</div>
        <Button variant="primary">Cv</Button>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center mt-6 sm:mt-8 md:mt-12 px-4 sm:px-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-blue-200 tracking-wide">
          John Wick
        </h1>
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mt-2 text-white">
          Actor and Artist
        </h2>

        <p className="max-w-xs sm:max-w-md md:max-w-xl lg:max-w-2xl mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-gray-300 leading-relaxed px-2">
          John Wick is a 2014 American neo-noir action thriller film directed by Chad
          Stahelski (in his directorial debut) from a screenplay by Derek Kolstad.
        </p>

        {/* Social Icons */}
        <div className="flex gap-4 sm:gap-6 md:gap-8 mt-4 sm:mt-6">
          <SocialIcon href="#" icon={<FaFacebookF className="text-black text-base sm:text-lg" />} />
          <SocialIcon href="#" icon={<FaYoutube className="text-black text-base sm:text-lg" />} />
          <SocialIcon href="#" icon={<FaLinkedinIn className="text-black text-base sm:text-lg" />} />
        </div>

        {/* Avatar Image */}
        <div className="mt-6 sm:mt-8 md:mt-10 relative">
          <div className="w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 lg:w-56 lg:h-56 bg-white rounded-full flex items-center justify-center overflow-hidden border-4 border-white mx-auto relative z-10 shadow-2xl">
            <Image
              src="/avatar.png"
              alt="John Wick Avatar"
              width={224}
              height={224}
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="mt-12 sm:mt-16 md:mt-20 px-4 sm:px-6 md:px-12 pb-12 sm:pb-16 md:pb-20 max-w-7xl mx-auto">
        <SectionHeader
          title="Services I Offer"
          subtitle="Legendary assassin John Wick (Keanu Reeves) retired from his violent career after marrying the love of his life. Her sudden death leaves John in deep mourning. When sadistic mobster Iosef Tarasov (Alfie Allen) and his thugs steal John's prized car and kill the puppy that was a last gift from his wife, John unleashes the remorseless killing machine within and seeks vengeance."
        />

        {/* My Cards */}
        <h4 className="text-lg sm:text-xl font-bold font-serif mb-4 sm:mb-6 text-blue-200">My Cards</h4>

        {/* Cards Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">

          {/* Card 1 */}
          <ServiceCard
            icon={<RxRulerSquare className="text-2xl sm:text-3xl" />}
            title="Design"
            description="Professional design services tailored to your needs. Creating stunning visuals that capture attention and communicate your brand message effectively."
            sub_Title="Learn More"
          />

          {/* Card 2 */}
          <ServiceCard
            icon={<FaFirstAid className="text-2xl sm:text-3xl" />}
            title="Support"
            description="24/7 dedicated support to help you with any issues. Our team is always ready to assist and ensure your projects run smoothly."
            sub_Title="Get Help"
          />

          {/* Card 3 */}
          <ServiceCard
            icon={<FaCogs className="text-2xl sm:text-3xl" />}
            title="Development"
            description="Full-stack development services from concept to deployment. Building robust, scalable solutions using the latest technologies."
            sub_Title="View Projects"
          />

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#030315] py-6 sm:py-8 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs sm:text-sm text-gray-400">© 2024 John Wick. All rights reserved.</p>
          <div className="flex gap-3 sm:gap-4">
            <SocialIcon href="#" icon={<FaFacebookF className="text-black text-sm" />} />
            <SocialIcon href="#" icon={<FaYoutube className="text-black text-sm" />} />
            <SocialIcon href="#" icon={<FaLinkedinIn className="text-black text-sm" />} />
          </div>
        </div>
      </footer>
    </main>
  );
}