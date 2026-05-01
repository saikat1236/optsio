import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  BarChart3, 
  Link as LinkIcon, 
  FileText, 
  Image, 
  Clock,
  TrendingUp,
  CheckCircle,
  Star,
  Monitor,
  Smartphone,
  RefreshCw,
  Shield,
  Gauge,
  Layout,
  List,
  File,
  Globe,
  Lock,
  Type,
  Zap,
  Sliders,
  LayoutGrid,
  AlertCircle,
  ArrowRightCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const Tools = () => {
  const sections = [
    {
      title: "Essential SEO Tools",
      tools: [
        {
          icon: FileText,
          title: 'Meta Title Test',
          description: 'Analyze your webpage\'s HTML title tag that defines the title displayed in search results and browser tabs.',
          badge: 'Essential',
          color: 'from-blue-500 to-blue-600'
        },
        {
          icon: FileText,
          title: 'Meta Description Test',
          description: 'Check your webpage\'s HTML description tag that provides a short summary in search results.',
          badge: 'Essential',
          color: 'from-blue-500 to-blue-600'
        },
        {
          icon: Search,
          title: 'Google Search Results Preview',
          description: 'Preview how your page appears in Google search results with title, URL, and description.',
          badge: '',
          color: 'from-purple-500 to-purple-600'
        },
        {
          icon: LinkIcon,
          title: 'Social Media Meta Tags Test',
          description: 'Verify social media meta tags that control how your page appears when shared on platforms.',
          badge: '',
          color: 'from-orange-500 to-orange-600'
        }
      ]
    },
    {
      title: "Content & Keywords",
      tools: [
        {
          icon: BarChart3,
          title: 'Most Common Keywords Test',
          description: 'Analyze keyword frequency and usage to understand content focus and optimization opportunities.',
          badge: 'Content',
          color: 'from-green-500 to-green-600'
        },
        {
          icon: Type,
          title: 'Keywords Usage Test',
          description: 'Check if your primary keywords are properly used in page titles, descriptions, and content.',
          badge: 'Content',
          color: 'from-green-500 to-green-600'
        },
        {
          icon: LayoutGrid,
          title: 'Keywords Cloud Test',
          description: 'Visual representation of keyword distribution and density across your content.',
          badge: 'Content',
          color: 'from-green-500 to-green-600'
        },
        {
          icon: ArrowRightCircle,
          title: 'Related Keywords Test',
          description: 'Discover semantically related keywords that help expand your content coverage.',
          badge: 'Content',
          color: 'from-green-500 to-green-600'
        },
        {
          icon: BarChart3,
          title: 'Competitor Domains Test',
          description: 'Identify competitors ranking for similar keywords in organic search results.',
          badge: 'Competitive',
          color: 'from-red-500 to-red-600'
        },
        {
          icon: FileText,
          title: 'Heading Tags Test',
          description: 'Check proper usage of heading tags (H1-H6) for content structure and SEO.',
          badge: 'Technical',
          color: 'from-teal-500 to-teal-600'
        },
        {
          icon: File,
          title: 'Robots.txt Test',
          description: 'Verify your robots.txt file configuration for search engine crawling instructions.',
          badge: 'Technical',
          color: 'from-teal-500 to-teal-600'
        },
        {
          icon: List,
          title: 'Sitemap Test',
          description: 'Check if your website has a properly formatted XML sitemap for search engines.',
          badge: 'Technical',
          color: 'from-teal-500 to-teal-600'
        },
        {
          icon: Globe,
          title: 'SEO Friendly URL Test',
          description: 'Analyze URL structure for SEO best practices including readability and keyword inclusion.',
          badge: 'Technical',
          color: 'from-teal-500 to-teal-600'
        },
        {
          icon: Image,
          title: 'Image Alt Test',
          description: 'Verify proper alt text usage for images to improve accessibility and SEO.',
          badge: 'Technical',
          color: 'from-teal-500 to-teal-600'
        },
        {
          icon: Smartphone,
          title: 'Responsive Image Test',
          description: 'Check if images are properly sized and optimized for different viewports.',
          badge: 'Technical',
          color: 'from-teal-500 to-teal-600'
        },
        {
          icon: Layout,
          title: 'Image Aspect Ratio Test',
          description: 'Verify correct image aspect ratios to prevent layout shifts and improve UX.',
          badge: 'Technical',
          color: 'from-teal-500 to-teal-600'
        }
      ]
    },
    {
      title: "Technical Optimization",
      tools: [
        {
          icon: Gauge,
          title: 'Page Speed Insights',
          description: 'Analyze loading speed with detailed recommendations for performance improvements.',
          badge: 'Performance',
          color: 'from-yellow-500 to-yellow-600'
        },
        {
          icon: Zap,
          title: 'JavaScript Minification Test',
          description: 'Check if JavaScript files are minified to reduce file size and improve loading.',
          badge: 'Performance',
          color: 'from-yellow-500 to-yellow-600'
        },
        {
          icon: Zap,
          title: 'CSS Minification Test',
          description: 'Verify CSS file minification to reduce file size and improve loading speed.',
          badge: 'Performance',
          color: 'from-yellow-500 to-yellow-600'
        },
        {
          icon: Clock,
          title: 'Render Blocking Resources Test',
          description: 'Identify JavaScript/CSS resources that block page rendering and slow load times.',
          badge: 'Performance',
          color: 'from-yellow-500 to-yellow-600'
        },
        {
          icon: Lock,
          title: 'SSL Checker and HTTPS Test',
          description: 'Verify proper HTTPS implementation and SSL certificate configuration.',
          badge: 'Security',
          color: 'from-indigo-500 to-indigo-600'
        },
        {
          icon: Shield,
          title: 'Mixed Content Test',
          description: 'Check for insecure resources loading on secure HTTPS pages.',
          badge: 'Security',
          color: 'from-indigo-500 to-indigo-600'
        },
        {
          icon: Shield,
          title: 'HSTS Test',
          description: 'Verify HTTP Strict Transport Security header implementation.',
          badge: 'Security',
          color: 'from-indigo-500 to-indigo-600'
        },
        {
          icon: Smartphone,
          title: 'Mobile Snapshot Test',
          description: 'Preview how your website renders on mobile devices.',
          badge: 'Mobile',
          color: 'from-pink-500 to-pink-600'
        },
        {
          icon: Sliders,
          title: 'Media Query Responsive Test',
          description: 'Check responsive design implementation using media queries.',
          badge: 'Mobile',
          color: 'from-pink-500 to-pink-600'
        },
        {
          icon: Layout,
          title: 'Structured Data Test',
          description: 'Verify structured data markup for rich results in search engines.',
          badge: 'Technical',
          color: 'from-cyan-500 to-cyan-600'
        },
        {
          icon: AlertCircle,
          title: 'Custom 404 Error Page Test',
          description: 'Check if your website uses a custom 404 error page.',
          badge: 'UX',
          color: 'from-amber-500 to-amber-600'
        },
        {
          icon: FileText,
          title: 'Canonical Tag Test',
          description: 'Verify proper implementation of canonical tags to prevent duplicate content issues.',
          badge: 'Technical',
          color: 'from-cyan-500 to-cyan-600'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">SEO Tools & Services</h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comprehensive suite of SEO tools to optimize your website, improve rankings, 
              and drive more organic traffic.
            </p>
          </div>

          {/* Tools Sections */}
          {sections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-16">
              <h2 className="text-2xl font-bold mb-6 border-b pb-2">{section.title}</h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {section.tools.map((tool, toolIndex) => (
                  <motion.div
                    key={toolIndex}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: toolIndex * 0.1 }}
                  >
                    <Card className="h-full hover:shadow-lg transition-all duration-300 group">
                      <CardHeader>
                        <div className="flex items-start justify-between mb-4">
                          <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${tool.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                            <tool.icon className="h-6 w-6 text-white" />
                          </div>
                          {tool.badge && (
                            <Badge 
                              variant="secondary"
                              className={tool.badge === 'Essential' ? 'bg-blue-100 text-blue-800' : 
                                         tool.badge === 'Content' ? 'bg-green-100 text-green-800' : 
                                         tool.badge === 'Technical' ? 'bg-teal-100 text-teal-800' : 
                                         tool.badge === 'Performance' ? 'bg-yellow-100 text-yellow-800' : 
                                         tool.badge === 'Security' ? 'bg-indigo-100 text-indigo-800' : 
                                         tool.badge === 'Mobile' ? 'bg-pink-100 text-pink-800' : 
                                         tool.badge === 'UX' ? 'bg-amber-100 text-amber-800' : 
                                         tool.badge === 'Competitive' ? 'bg-red-100 text-red-800' : ''}
                            >
                              {tool.badge}
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-xl mb-2">{tool.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                          {tool.description}
                        </p>
                        <Button className="w-full" variant="outline">
                          Run Test
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}

          {/* Additional Tools Section */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6 border-b pb-2">Advanced SEO Tools</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: File,
                  title: 'Disallow Directive Test',
                  description: 'Verify robots.txt disallow directives that block search engines from specific site sections.',
                  badge: 'Technical',
                  color: 'from-teal-500 to-teal-600'
                },
                {
                  icon: RefreshCw,
                  title: 'Meta Refresh Test',
                  description: 'Check for refresh meta tags that automatically redirect users after a specified time.',
                  badge: 'Technical',
                  color: 'from-teal-500 to-teal-600'
                },
                {
                  icon: Shield,
                  title: 'SPF Records Test',
                  description: 'Verify Sender Policy Framework records in your DNS to prevent email spoofing.',
                  badge: 'Security',
                  color: 'from-indigo-500 to-indigo-600'
                },
                {
                  icon: FileText,
                  title: 'Ads.txt Validation',
                  description: 'Validate your ads.txt file format for programmatic advertising compliance.',
                  badge: 'Monetization',
                  color: 'from-purple-500 to-purple-600'
                },
                {
                  icon: Type,
                  title: 'Spell Check Test',
                  description: 'Identify misspelled words on your webpage to improve content quality.',
                  badge: 'Content',
                  color: 'from-green-500 to-green-600'
                }
              ].map((tool, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 group">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${tool.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                          <tool.icon className="h-6 w-6 text-white" />
                        </div>
                        {tool.badge && (
                          <Badge variant="secondary">{tool.badge}</Badge>
                        )}
                      </div>
                      <CardTitle className="text-xl mb-2">{tool.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        {tool.description}
                      </p>
                      <Button className="w-full" variant="outline">
                        Run Test
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center text-white mb-16"
          >
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">Earn a Completion Certificate</h2>
              <p className="text-lg text-blue-100 mb-6">
                Master SEO with our comprehensive tools and earn a certificate upon completing all tests.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/analysis">
                  <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                    Start Free Analysis
                  </Button>
                </Link>
                <Link to="#">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                    View Certificate Requirements
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Features Section */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center mb-8">Why Choose Our SEO Tools?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Star,
                  title: 'Comprehensive Analysis',
                  description: 'Complete suite of tools covering all aspects of SEO from technical to content optimization.'
                },
                {
                  icon: Zap,
                  title: 'Actionable Insights',
                  description: 'Get specific recommendations to fix issues and improve your search rankings.'
                },
                {
                  icon: CheckCircle,
                  title: 'Certification Program',
                  description: 'Earn recognized certificates by completing our comprehensive SEO mastery programs.'
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default Tools;