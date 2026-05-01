
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChevronDown, ChevronUp, Search, MessageCircle, HelpCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([0]); // First item open by default
  const [searchTerm, setSearchTerm] = useState('');

  const faqs = [
    {
      category: 'Getting Started',
      question: 'How does your AI-powered SEO analysis work?',
      answer: 'Our AI analyzes your website using advanced algorithms that examine over 200 ranking factors. It crawls your site like search engines do, identifies technical issues, content gaps, and optimization opportunities. The AI then provides personalized recommendations with step-by-step instructions and code examples to help you improve your rankings.'
    },
    {
      category: 'Getting Started',
      question: 'Do I need technical knowledge to use your tools?',
      answer: 'Not at all! Our tools are designed for users of all skill levels. We provide clear, actionable recommendations with detailed explanations. For technical fixes, we include code snippets and step-by-step guides. If you need help, our support team is always ready to assist you.'
    },
    {
      category: 'Features',
      question: 'What makes your SEO analysis different from other tools?',
      answer: 'Our AI-powered analysis goes beyond basic checks. We use machine learning to understand search intent, analyze content quality, and predict ranking potential. Our tool provides real-time competitive analysis, personalized recommendations, and tracks the impact of your changes over time.'
    },
    {
      category: 'Features',
      question: 'Can I track my competitors with your tools?',
      answer: 'Yes! Our competitor analysis feature allows you to monitor your competitors\' SEO strategies, track their keyword rankings, analyze their backlink profiles, and identify opportunities where you can outrank them. You can add up to 10 competitors depending on your plan.'
    },
    {
      category: 'Pricing',
      question: 'Is there a free trial available?',
      answer: 'Yes, we offer a 14-day free trial for all our plans. You can access all features during the trial period without providing a credit card. After the trial, you can choose the plan that best fits your needs or continue with our free tier with limited features.'
    },
    {
      category: 'Pricing',
      question: 'Can I change my plan at any time?',
      answer: 'Absolutely! You can upgrade or downgrade your plan at any time. When you upgrade, you\'ll be charged the prorated amount for the remainder of your billing cycle. When you downgrade, the change will take effect at the start of your next billing period.'
    },
    {
      category: 'Technical',
      question: 'How often is my website analyzed?',
      answer: 'The frequency depends on your plan. Basic plans include monthly analysis, Pro plans get weekly updates, and Enterprise plans receive daily monitoring. You can also trigger manual scans at any time to check the impact of your optimization efforts.'
    },
    {
      category: 'Technical',
      question: 'Do you provide API access?',
      answer: 'Yes, Pro and Enterprise plans include API access. Our RESTful API allows you to integrate our SEO data into your own applications, automate reporting, and build custom dashboards. We provide comprehensive documentation and SDKs for popular programming languages.'
    },
    {
      category: 'Support',
      question: 'What kind of support do you offer?',
      answer: 'We provide multiple support channels: email support for all plans, priority support for Pro users, and dedicated phone support for Enterprise customers. We also have a comprehensive knowledge base, video tutorials, and a community forum where you can get help from other users.'
    },
    {
      category: 'Support',
      question: 'Do you offer training or consultation services?',
      answer: 'Yes! Enterprise plans include custom training sessions for your team. We also offer one-on-one consultation calls for Pro users. Additionally, we regularly host webinars and workshops that are free for all users to attend.'
    },
    {
      category: 'Results',
      question: 'How long does it take to see SEO results?',
      answer: 'SEO results typically take 3-6 months to become noticeable, but this varies depending on your website\'s current state, competition level, and how quickly you implement our recommendations. You may see improvements in technical scores and user experience within days, while ranking improvements take longer.'
    },
    {
      category: 'Results',
      question: 'What kind of results can I expect?',
      answer: 'Our users typically see 25-40% improvement in organic traffic within 6 months. Results vary based on industry, competition, and implementation speed. We provide detailed analytics and progress tracking so you can monitor your improvements over time and adjust your strategy accordingly.'
    }
  ];

  const categories = ['All', ...Array.from(new Set(faqs.map(faq => faq.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Get answers to the most common questions about our SEO tools and services
            </p>
          </div>

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "bg-gradient-to-r from-blue-500 to-purple-500" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>
          </motion.div>

          {/* FAQ Items */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-4 mb-12"
          >
            {filteredFaqs.map((faq, index) => (
              <Card key={index} className="overflow-hidden">
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full p-6 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-blue-600 dark:text-blue-400 mb-1">
                          {faq.category}
                        </div>
                        <h3 className="text-lg font-semibold">{faq.question}</h3>
                      </div>
                      {openItems.includes(index) ? (
                        <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                  
                  {openItems.includes(index) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-gray-200 dark:border-gray-700"
                    >
                      <div className="p-6 pt-4">
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            ))}
          </motion.div>

          {/* No results */}
          {filteredFaqs.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <HelpCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No questions found</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Try adjusting your search terms or category filter
              </p>
            </motion.div>
          )}

          {/* Contact Support */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center text-white"
          >
            <MessageCircle className="h-12 w-12 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
            <p className="text-lg text-blue-100 mb-6">
              Can't find the answer you're looking for? Our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                Contact Support
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Schedule a Demo
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default FAQ;
