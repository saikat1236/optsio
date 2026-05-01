
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Search, 
  Loader, 
  BarChart3,
  Globe,
  Shield,
  Smartphone,
  Zap,
  FileText,
  Download,
  RefreshCw,
  Info,
  Settings,
  Target,
  TrendingUp,
  Users,
  Activity
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import axios from 'axios';
import { analyzeWebsite as analyzeWebsiteSEO, SEOAnalysisResult } from '@/lib/seo-analyzer';
import { generatePDFReport, generatePDFFromHTML } from '@/lib/pdf-generator';

const Analysis = () => {
  const [url, setUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<SEOAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const analyzeWebsite = async () => {
    if (!url) return;
    
    setIsAnalyzing(true);
    setError(null);
    
    try {
      console.log('Starting analysis for:', url);
      const analysisResult = await performSEOAnalysis(url);
      console.log('Analysis completed:', analysisResult);
      setResults(analysisResult);
    } catch (err) {
      console.error('Analysis failed:', err);
      setError('Failed to analyze website. Please check the URL and try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const performSEOAnalysis = async (targetUrl: string): Promise<SEOAnalysisResult> => {
    try {
      return await analyzeWebsiteSEO(targetUrl);
    } catch (error) {
      throw new Error(`Failed to analyze website: ${error.message}`);
    }
  };

  const reAnalyze = () => {
    setResults(null);
    setError(null);
    if (url) {
      analyzeWebsite();
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
      case 'failed':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Info className="h-5 w-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'passed':
        return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
      case 'warning':
        return 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800';
      case 'failed':
        return 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800';
      default:
        return 'bg-gray-50 dark:bg-gray-900/20 border-gray-200 dark:border-gray-800';
    }
  };

  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const handleDownloadPDF = async () => {
    if (!results) return;
    
    setIsGeneratingPDF(true);
    
    try {
      // Try the HTML-based method first (better formatting)
      await generatePDFFromHTML(results);
    } catch (error) {
      console.error('PDF generation failed:', error);
      
      // Fallback to text-based PDF
      try {
        await generatePDFReport(results);
      } catch (fallbackError) {
        console.error('Fallback PDF generation also failed:', fallbackError);
        alert('Failed to generate PDF report. Please try again.');
      }
    } finally {
      setIsGeneratingPDF(false);
    }
  };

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
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Comprehensive SEO Analysis</h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Get detailed insights into your website's SEO performance with our advanced analysis tool
            </p>
          </div>

          {/* URL Input Form */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <Input
                  type="url"
                  placeholder="https://example.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="flex-1"
                  disabled={isAnalyzing}
                />
                <Button 
                  onClick={analyzeWebsite}
                  disabled={!url || isAnalyzing}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Search className="mr-2 h-4 w-4" />
                      Analyze Website
                    </>
                  )}
                </Button>
                <Button 
                  onClick={() => {
                    setUrl('https://facebook.com');
                    setTimeout(() => analyzeWebsite(), 100);
                  }}
                  disabled={isAnalyzing}
                  variant="outline"
                  className="bg-green-600 text-white hover:bg-green-700"
                >
                  Test Analysis
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6"
            >
              <Card className="border-red-200 bg-red-50 dark:bg-red-900/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 text-red-600">
                    <XCircle className="h-5 w-5" />
                    <span>{error}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Loading State */}
          {isAnalyzing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4">
                <Loader className="h-8 w-8 text-white animate-spin" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Analyzing Your Website</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Our advanced SEO analysis engine is examining your site's performance...
              </p>
            </motion.div>
          )}

          {/* Results */}
          {results && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              {/* Score Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-6 w-6" />
                      <span>SEO Analysis Score</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-3xl font-bold text-blue-600">{results.score}/100</div>
                      <Button onClick={reAnalyze} variant="outline" size="sm">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Re-analyze
                      </Button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>SEO Score</span>
                      <span>{results.score}%</span>
                    </div>
                    <Progress value={results.score} className="h-3" />
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{results.summary.passed}</div>
                      <div className="text-sm text-gray-500">Passed</div>
                    </div>
                    <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">{results.summary.warnings}</div>
                      <div className="text-sm text-gray-500">Warnings</div>
                    </div>
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">{results.summary.failed}</div>
                      <div className="text-sm text-gray-500">Issues</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Detailed Analysis Tabs */}
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-6">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="common">Common SEO</TabsTrigger>
                  <TabsTrigger value="speed">Speed</TabsTrigger>
                  <TabsTrigger value="security">Security</TabsTrigger>
                  <TabsTrigger value="mobile">Mobile</TabsTrigger>
                  <TabsTrigger value="advanced">Advanced</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  {/* Meta Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Meta Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <div>
                            <label className="text-sm font-medium text-gray-600">Title</label>
                            <p className="text-sm">{results.meta.title || 'Not found'}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-600">Description</label>
                            <p className="text-sm">{results.meta.description || 'Not found'}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-600">Canonical URL</label>
                            <p className="text-sm">{results.meta.canonical || 'Not found'}</p>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div>
                            <label className="text-sm font-medium text-gray-600">Viewport</label>
                            <p className="text-sm">{results.meta.viewport || 'Not found'}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-600">Robots</label>
                            <p className="text-sm">{results.meta.robots || 'Not found'}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Performance Metrics */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Zap className="h-5 w-5" />
                        Performance Metrics
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <div className="text-2xl font-bold text-blue-600">{results.performance.loadTime}s</div>
                          <div className="text-sm text-gray-500">Load Time</div>
                        </div>
                        <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                          <div className="text-2xl font-bold text-green-600">{results.performance.pageSize}KB</div>
                          <div className="text-sm text-gray-500">Page Size</div>
                        </div>
                        <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                          <div className="text-2xl font-bold text-yellow-600">{results.performance.requests}</div>
                          <div className="text-sm text-gray-500">HTTP Requests</div>
                        </div>
                        <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                          <div className="text-2xl font-bold text-purple-600">{results.score}%</div>
                          <div className="text-sm text-gray-500">SEO Score</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Common SEO Issues */}
                <TabsContent value="common">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Globe className="h-5 w-5" />
                        Common SEO Issues
                        <Badge variant="secondary">{results.sections['Common SEO Issues'].score}%</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {results.sections['Common SEO Issues'].tests.map((test, index) => (
                          <div key={index} className={`p-4 rounded-lg border ${getStatusColor(test.status)}`}>
                            <div className="flex items-start gap-3">
                              {getStatusIcon(test.status)}
                              <div className="flex-1">
                                <h4 className="font-medium">{test.name}</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{test.description}</p>
                                {test.details && (
                                  <div className="mt-2 text-sm">
                                    {Object.entries(test.details).map(([key, value]) => (
                                      <div key={key} className="text-gray-500">
                                        <span className="font-medium">{key}:</span> {String(value)}
                                      </div>
                                    ))}
                                  </div>
                                )}
                                {test.fix && (
                                  <div className="mt-3">
                                    <Badge variant="outline" className="mb-2">How to fix</Badge>
                                    <p className="text-sm">{test.fix}</p>
                                    {test.code && (
                                      <pre className="mt-2 bg-gray-800 text-green-400 p-3 rounded text-xs overflow-x-auto">
                                        <code>{test.code}</code>
                                      </pre>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Speed Optimizations */}
                <TabsContent value="speed">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Zap className="h-5 w-5" />
                        Speed Optimizations
                        <Badge variant="secondary">{results.sections['Speed Optimizations'].score}%</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {results.sections['Speed Optimizations'].tests.map((test, index) => (
                          <div key={index} className={`p-4 rounded-lg border ${getStatusColor(test.status)}`}>
                            <div className="flex items-start gap-3">
                              {getStatusIcon(test.status)}
                              <div className="flex-1">
                                <h4 className="font-medium">{test.name}</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{test.description}</p>
                                {test.details && (
                                  <div className="mt-2 text-sm">
                                    {Object.entries(test.details).map(([key, value]) => (
                                      <div key={key} className="text-gray-500">
                                        <span className="font-medium">{key}:</span> {String(value)}
                                      </div>
                                    ))}
                                  </div>
                                )}
                                {test.fix && (
                                  <div className="mt-3">
                                    <Badge variant="outline" className="mb-2">How to fix</Badge>
                                    <p className="text-sm">{test.fix}</p>
                                    {test.code && (
                                      <pre className="mt-2 bg-gray-800 text-green-400 p-3 rounded text-xs overflow-x-auto">
                                        <code>{test.code}</code>
                                      </pre>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Server and Security */}
                <TabsContent value="security">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="h-5 w-5" />
                        Server and Security
                        <Badge variant="secondary">{results.sections['Server and Security'].score}%</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {results.sections['Server and Security'].tests.map((test, index) => (
                          <div key={index} className={`p-4 rounded-lg border ${getStatusColor(test.status)}`}>
                            <div className="flex items-start gap-3">
                              {getStatusIcon(test.status)}
                              <div className="flex-1">
                                <h4 className="font-medium">{test.name}</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{test.description}</p>
                                {test.details && (
                                  <div className="mt-2 text-sm">
                                    {Object.entries(test.details).map(([key, value]) => (
                                      <div key={key} className="text-gray-500">
                                        <span className="font-medium">{key}:</span> {String(value)}
                                      </div>
                                    ))}
                                  </div>
                                )}
                                {test.fix && (
                                  <div className="mt-3">
                                    <Badge variant="outline" className="mb-2">How to fix</Badge>
                                    <p className="text-sm">{test.fix}</p>
                                    {test.code && (
                                      <pre className="mt-2 bg-gray-800 text-green-400 p-3 rounded text-xs overflow-x-auto">
                                        <code>{test.code}</code>
                                      </pre>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Mobile Usability */}
                <TabsContent value="mobile">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Smartphone className="h-5 w-5" />
                        Mobile Usability
                        <Badge variant="secondary">{results.sections['Mobile Usability'].score}%</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {results.sections['Mobile Usability'].tests.map((test, index) => (
                          <div key={index} className={`p-4 rounded-lg border ${getStatusColor(test.status)}`}>
                            <div className="flex items-start gap-3">
                              {getStatusIcon(test.status)}
                              <div className="flex-1">
                                <h4 className="font-medium">{test.name}</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{test.description}</p>
                                {test.details && (
                                  <div className="mt-2 text-sm">
                                    {Object.entries(test.details).map(([key, value]) => (
                                      <div key={key} className="text-gray-500">
                                        <span className="font-medium">{key}:</span> {String(value)}
                                      </div>
                                    ))}
                                  </div>
                                )}
                                {test.fix && (
                                  <div className="mt-3">
                                    <Badge variant="outline" className="mb-2">How to fix</Badge>
                                    <p className="text-sm">{test.fix}</p>
                                    {test.code && (
                                      <pre className="mt-2 bg-gray-800 text-green-400 p-3 rounded text-xs overflow-x-auto">
                                        <code>{test.code}</code>
                                      </pre>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Advanced SEO */}
                <TabsContent value="advanced">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Settings className="h-5 w-5" />
                        Advanced SEO
                        <Badge variant="secondary">{results.sections['Advanced SEO'].score}%</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {results.sections['Advanced SEO'].tests.map((test, index) => (
                          <div key={index} className={`p-4 rounded-lg border ${getStatusColor(test.status)}`}>
                            <div className="flex items-start gap-3">
                              {getStatusIcon(test.status)}
                              <div className="flex-1">
                                <h4 className="font-medium">{test.name}</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{test.description}</p>
                                {test.details && (
                                  <div className="mt-2 text-sm">
                                    {Object.entries(test.details).map(([key, value]) => (
                                      <div key={key} className="text-gray-500">
                                        <span className="font-medium">{key}:</span> {String(value)}
                                      </div>
                                    ))}
                                  </div>
                                )}
                                {test.fix && (
                                  <div className="mt-3">
                                    <Badge variant="outline" className="mb-2">How to fix</Badge>
                                    <p className="text-sm">{test.fix}</p>
                                    {test.code && (
                                      <pre className="mt-2 bg-gray-800 text-green-400 p-3 rounded text-xs overflow-x-auto">
                                        <code>{test.code}</code>
                                      </pre>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>

              {/* Download Report Button */}
              <div className="text-center">
                <Button 
                  onClick={handleDownloadPDF}
                  disabled={!results || isGeneratingPDF}
                  data-download-pdf
                  className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                >
                  {isGeneratingPDF ? (
                    <>
                      <Loader className="mr-2 h-4 w-4 animate-spin" />
                      Generating PDF...
                    </>
                  ) : (
                    <>
                      <Download className="mr-2 h-4 w-4" />
                      Download PDF Report
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default Analysis;
