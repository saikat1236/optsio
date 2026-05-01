
import { Link } from 'react-router-dom';
import { Search, Github, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
                       <img src="/logo.jpeg" alt="optsio logo" className="w-10 h-10" />
              <span className="text-xl font-bold">optsio</span>
            </div>
            <p className="text-gray-400 text-sm">
              AI-powered SEO analysis that helps businesses improve their search rankings and drive more organic traffic.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <div className="space-y-2 text-sm">
              <Link to="/analysis" className="block text-gray-400 hover:text-white transition-colors">
                SEO Analysis
              </Link>
              <Link to="#" className="block text-gray-400 hover:text-white transition-colors">
                Tools & Services
              </Link>
              <Link to="#" className="block text-gray-400 hover:text-white transition-colors">
                Pricing
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <div className="space-y-2 text-sm">
              <Link to="#" className="block text-gray-400 hover:text-white transition-colors">
                Blog
              </Link>
              <Link to="#" className="block text-gray-400 hover:text-white transition-colors">
                FAQ
              </Link>
              <a href="#" className="block text-gray-400 hover:text-white transition-colors">
                Documentation
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <div className="space-y-2 text-sm">
              <a href="#" className="block text-gray-400 hover:text-white transition-colors">
                About Us
              </a>
              <a href="#" className="block text-gray-400 hover:text-white transition-colors">
                Contact
              </a>
              <a href="#" className="block text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 SEO AI. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Github className="h-5 w-5" />
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">
              <Youtube className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
