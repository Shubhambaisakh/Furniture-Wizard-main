
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Youtube, Linkedin, BookOpen } from "lucide-react";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { OptimizedImage } from "@/components/ui/optimized-image";

export default function Footer() {
  return (
    <footer className="bg-[#333333] text-white">
      <div className="container mx-auto p-6 md:p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo and About */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center">
              <OptimizedImage 
                src="/lovable-uploads/20607f1b-013a-4136-bf31-600a8dec7249.png" 
                alt="Resin Alchemy Logo" 
                className="h-12 w-auto object-contain bg-white rounded-full p-1"
              />
              <span className="ml-2 text-xl font-playfair font-semibold">
                Furniture Wizard
              </span>
            </Link>
            <p className="text-gray-300 text-sm">
              B.Tech CSE Student & Web Developer
            </p>
            <div className="flex space-x-4">
              <a href="https://github.com/Shubhambaisakh" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/shubhambaisakh/" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="https://www.instagram.com/shubhambaisakh/" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold font-playfair">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/gallery" className="text-gray-300 hover:text-white transition-colors">Gallery</Link>
              </li>
              <li>
                <Link to="/custom-orders" className="text-gray-300 hover:text-white transition-colors">Custom Orders</Link>
              </li>
              <li>
                <Link to="/bulk-orders" className="text-gray-300 hover:text-white transition-colors">Bulk Orders</Link>
              </li>
              <li>
                <Link to="/about-us" className="text-gray-300 hover:text-white transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-300 hover:text-white transition-colors">Blog</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact Us</Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-300 hover:text-white transition-colors">FAQ</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold font-playfair">Contact Us</h3>
            <ul className="space-y-2">
              <li className="text-gray-300">
                <span className="font-medium text-white">Email:</span> baisakhshubham@gmail.com
              </li>
              <li className="text-gray-300">
                <span className="font-medium text-white">Phone:</span> +91 97256 56895
              </li>
              <li className="text-gray-300">
                <span className="font-medium text-white">Address:</span> Vapi, Gujarat, India
              </li>
            </ul>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <h4 className="text-sm font-medium mb-2">Guide</h4>
                <OptimizedImage 
                  src="/lovable-uploads/707da0f9-2e78-49e4-8a9d-bb2182102b1e.png" 
                  alt="Guide QR" 
                  className="max-w-[80px] bg-white p-1 rounded"
                />
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2">GitHub</h4>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.open('https://github.com/Shubhambaisakh', '_blank')}
                  className="text-xs"
                >
                  Visit Profile
                </Button>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold font-playfair">Newsletter</h3>
            <p className="text-gray-300 text-sm">
              Subscribe to our newsletter for exclusive offers, design inspiration, and updates.
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 pt-6 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Furniture Wizard. All rights reserved.
          </div>
          <div className="flex space-x-4 text-sm text-gray-400">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
