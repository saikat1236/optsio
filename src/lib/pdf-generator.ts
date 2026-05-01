import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { SEOAnalysisResult } from './seo-analyzer';

export async function generatePDFReport(results: SEOAnalysisResult): Promise<void> {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - (margin * 2);
  
  let yPosition = margin;
  const lineHeight = 7;
  const sectionSpacing = 15;

  // Helper function to add text with word wrapping
  const addWrappedText = (text: string, x: number, y: number, maxWidth: number, fontSize: number = 12) => {
    pdf.setFontSize(fontSize);
    const lines = pdf.splitTextToSize(text, maxWidth);
    pdf.text(lines, x, y);
    return lines.length * (fontSize * 0.4);
  };

  // Helper function to add a new page if needed
  const addPageIfNeeded = (requiredSpace: number) => {
    if (yPosition + requiredSpace > pageHeight - margin) {
      pdf.addPage();
      yPosition = margin;
    }
  };

  // Title
  pdf.setFontSize(24);
  pdf.setFont('helvetica', 'bold');
  pdf.text('SEO Analysis Report', margin, yPosition);
  yPosition += 15;

  // URL and Score
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'normal');
  pdf.text(`URL: ${results.url}`, margin, yPosition);
  yPosition += 10;
  
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text(`Overall SEO Score: ${results.score}/100`, margin, yPosition);
  yPosition += 15;

  // Summary
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Summary', margin, yPosition);
  yPosition += 10;

  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'normal');
  pdf.text(`Passed: ${results.summary.passed}`, margin, yPosition);
  yPosition += 6;
  pdf.text(`Warnings: ${results.summary.warnings}`, margin, yPosition);
  yPosition += 6;
  pdf.text(`Issues: ${results.summary.failed}`, margin, yPosition);
  yPosition += sectionSpacing;

  // Meta Information
  addPageIfNeeded(50);
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Meta Information', margin, yPosition);
  yPosition += 10;

  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  
  if (results.meta.title) {
    pdf.text(`Title: ${results.meta.title}`, margin, yPosition);
    yPosition += 6;
  }
  
  if (results.meta.description) {
    const descHeight = addWrappedText(`Description: ${results.meta.description}`, margin, yPosition, contentWidth, 10);
    yPosition += descHeight + 2;
  }
  
  if (results.meta.canonical) {
    pdf.text(`Canonical: ${results.meta.canonical}`, margin, yPosition);
    yPosition += 6;
  }
  
  yPosition += sectionSpacing;

  // Performance Metrics
  addPageIfNeeded(40);
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Performance Metrics', margin, yPosition);
  yPosition += 10;

  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  
  if (results.performance.loadTime) {
    pdf.text(`Load Time: ${results.performance.loadTime}s`, margin, yPosition);
    yPosition += 6;
  }
  
  if (results.performance.pageSize) {
    pdf.text(`Page Size: ${results.performance.pageSize}KB`, margin, yPosition);
    yPosition += 6;
  }
  
  if (results.performance.requests) {
    pdf.text(`HTTP Requests: ${results.performance.requests}`, margin, yPosition);
    yPosition += 6;
  }
  
  yPosition += sectionSpacing;

  // Detailed Analysis by Section
  for (const [sectionName, section] of Object.entries(results.sections)) {
    addPageIfNeeded(100);
    
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`${sectionName} (${section.score}%)`, margin, yPosition);
    yPosition += 10;

    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');

    for (const test of section.tests) {
      // Test name
      pdf.setFont('helvetica', 'bold');
      const testNameHeight = addWrappedText(test.name, margin, yPosition, contentWidth, 10);
      yPosition += testNameHeight + 2;

      // Test description
      pdf.setFont('helvetica', 'normal');
      const descHeight = addWrappedText(test.description, margin + 5, yPosition, contentWidth - 5, 9);
      yPosition += descHeight + 2;

      // Test status with color coding
      const statusColors = {
        'passed': [0, 128, 0],
        'warning': [255, 165, 0],
        'failed': [255, 0, 0]
      };
      
      const color = statusColors[test.status as keyof typeof statusColors] || [0, 0, 0];
      pdf.setTextColor(color[0], color[1], color[2]);
      pdf.text(`Status: ${test.status.toUpperCase()}`, margin + 5, yPosition);
      pdf.setTextColor(0, 0, 0);
      yPosition += 6;

      // Fix recommendation
      if (test.fix) {
        pdf.setFont('helvetica', 'italic');
        const fixHeight = addWrappedText(`Fix: ${test.fix}`, margin + 5, yPosition, contentWidth - 5, 9);
        yPosition += fixHeight + 2;
        pdf.setFont('helvetica', 'normal');
      }

      // Test details
      if (test.details) {
        pdf.setFontSize(8);
        for (const [key, value] of Object.entries(test.details)) {
          pdf.text(`${key}: ${String(value)}`, margin + 10, yPosition);
          yPosition += 4;
        }
        pdf.setFontSize(10);
      }

      yPosition += 8;
    }

    yPosition += sectionSpacing;
  }

  // Recommendations
  addPageIfNeeded(60);
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Key Recommendations', margin, yPosition);
  yPosition += 10;

  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');

  const recommendations = [
    'Implement missing meta tags and optimize existing ones',
    'Ensure proper heading structure (H1, H2, H3)',
    'Optimize page loading speed and reduce HTTP requests',
    'Implement HTTPS and security headers',
    'Ensure mobile responsiveness and touch-friendly design',
    'Add structured data markup for better search visibility',
    'Create XML sitemaps and robots.txt files',
    'Optimize images and implement lazy loading'
  ];

  for (const recommendation of recommendations) {
    const recHeight = addWrappedText(`• ${recommendation}`, margin, yPosition, contentWidth, 10);
    yPosition += recHeight + 2;
  }

  // Footer
  const totalPages = pdf.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    pdf.setPage(i);
    pdf.setFontSize(8);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Generated on ${new Date().toLocaleDateString()} | Page ${i} of ${totalPages}`, margin, pageHeight - 10);
  }

  // Save the PDF
  const filename = `seo-analysis-${results.url.replace(/[^a-zA-Z0-9]/g, '-')}-${new Date().toISOString().split('T')[0]}.pdf`;
  pdf.save(filename);
}

// Alternative method using HTML to PDF conversion
export async function generatePDFFromHTML(results: SEOAnalysisResult): Promise<void> {
  // Create a temporary HTML element for the report
  const reportElement = document.createElement('div');
  reportElement.style.position = 'absolute';
  reportElement.style.left = '-9999px';
  reportElement.style.top = '0';
  reportElement.style.width = '800px';
  reportElement.style.backgroundColor = 'white';
  reportElement.style.padding = '40px';
  reportElement.style.fontFamily = 'Arial, sans-serif';
  reportElement.style.fontSize = '12px';
  reportElement.style.lineHeight = '1.4';

  // Generate HTML content
  reportElement.innerHTML = `
    <div style="text-align: center; margin-bottom: 30px;">
      <h1 style="color: #2563eb; margin-bottom: 10px;">SEO Analysis Report</h1>
      <p style="color: #6b7280; font-size: 14px;">Generated on ${new Date().toLocaleDateString()}</p>
    </div>

    <div style="margin-bottom: 30px;">
      <h2 style="color: #1f2937; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Website Information</h2>
      <p><strong>URL:</strong> ${results.url}</p>
      <p><strong>Overall Score:</strong> <span style="color: #059669; font-weight: bold;">${results.score}/100</span></p>
    </div>

    <div style="margin-bottom: 30px;">
      <h2 style="color: #1f2937; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Summary</h2>
      <div style="display: flex; gap: 20px; margin-bottom: 20px;">
        <div style="text-align: center; padding: 15px; background-color: #dcfce7; border-radius: 8px; flex: 1;">
          <div style="font-size: 24px; font-weight: bold; color: #059669;">${results.summary.passed}</div>
          <div style="font-size: 12px; color: #059669;">Passed</div>
        </div>
        <div style="text-align: center; padding: 15px; background-color: #fef3c7; border-radius: 8px; flex: 1;">
          <div style="font-size: 24px; font-weight: bold; color: #d97706;">${results.summary.warnings}</div>
          <div style="font-size: 12px; color: #d97706;">Warnings</div>
        </div>
        <div style="text-align: center; padding: 15px; background-color: #fee2e2; border-radius: 8px; flex: 1;">
          <div style="font-size: 24px; font-weight: bold; color: #dc2626;">${results.summary.failed}</div>
          <div style="font-size: 12px; color: #dc2626;">Issues</div>
        </div>
      </div>
    </div>

    <div style="margin-bottom: 30px;">
      <h2 style="color: #1f2937; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Detailed Analysis</h2>
      ${Object.entries(results.sections).map(([sectionName, section]) => `
        <div style="margin-bottom: 25px;">
          <h3 style="color: #374151; margin-bottom: 10px;">${sectionName} (${section.score}%)</h3>
          ${section.tests.map(test => `
            <div style="margin-bottom: 15px; padding: 10px; border-left: 4px solid ${
              test.status === 'passed' ? '#059669' : 
              test.status === 'warning' ? '#d97706' : '#dc2626'
            }; background-color: #f9fafb;">
              <div style="font-weight: bold; margin-bottom: 5px;">${test.name}</div>
              <div style="color: #6b7280; margin-bottom: 5px;">${test.description}</div>
              <div style="font-size: 11px; color: ${
                test.status === 'passed' ? '#059669' : 
                test.status === 'warning' ? '#d97706' : '#dc2626'
              }; text-transform: uppercase; font-weight: bold;">${test.status}</div>
              ${test.fix ? `<div style="margin-top: 5px; font-style: italic; color: #6b7280;">Fix: ${test.fix}</div>` : ''}
            </div>
          `).join('')}
        </div>
      `).join('')}
    </div>

    <div style="margin-bottom: 30px;">
      <h2 style="color: #1f2937; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Key Recommendations</h2>
      <ul style="color: #374151;">
        <li>Implement missing meta tags and optimize existing ones</li>
        <li>Ensure proper heading structure (H1, H2, H3)</li>
        <li>Optimize page loading speed and reduce HTTP requests</li>
        <li>Implement HTTPS and security headers</li>
        <li>Ensure mobile responsiveness and touch-friendly design</li>
        <li>Add structured data markup for better search visibility</li>
        <li>Create XML sitemaps and robots.txt files</li>
        <li>Optimize images and implement lazy loading</li>
      </ul>
    </div>
  `;

  // Add to document temporarily
  document.body.appendChild(reportElement);

  try {
    // Convert to canvas
    const canvas = await html2canvas(reportElement, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff'
    });

    // Convert canvas to PDF
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210;
    const pageHeight = 295;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;

    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    // Save the PDF
    const filename = `seo-analysis-${results.url.replace(/[^a-zA-Z0-9]/g, '-')}-${new Date().toISOString().split('T')[0]}.pdf`;
    pdf.save(filename);
  } finally {
    // Clean up
    document.body.removeChild(reportElement);
  }
} 