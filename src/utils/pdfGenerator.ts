import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Result } from '@types/index';

export class PDFGenerator {
  static async generateResultPDF(result: Result, studentName: string): Promise<void> {
    const element = document.getElementById('result-content');
    if (!element) {
      console.error('Result content element not found');
      return;
    }

    try {
      // Capture the HTML as image
      const canvas = await html2canvas(element, {
        scale: 2,
        logging: false,
        useCORS: true,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      let heightLeft = canvas.height * (imgWidth / canvas.width);
      let position = 0;

      // Add first page
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, heightLeft);
      heightLeft -= pageHeight;

      // Add additional pages if needed
      while (heightLeft >= 0) {
        position = heightLeft - canvas.height * (imgWidth / canvas.width);
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, heightLeft);
        heightLeft -= pageHeight;
      }

      pdf.save(`exam_result_${studentName}_${new Date().getTime()}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  }

  static async generateDetailedResultPDF(result: Result, studentName: string, examTitle: string): Promise<void> {
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    let yPosition = 20;
    const lineHeight = 7;
    const pageHeight = pdf.internal.pageSize.height;
    const margin = 20;

    // Header
    pdf.setFontSize(20);
    pdf.text('Exam Result Report', margin, yPosition);
    yPosition += 15;

    // Student and Exam Info
    pdf.setFontSize(12);
    pdf.text(`Student Name: ${studentName}`, margin, yPosition);
    yPosition += lineHeight;
    pdf.text(`Exam: ${examTitle}`, margin, yPosition);
    yPosition += lineHeight;
    pdf.text(`Date: ${new Date(result.submittedAt).toLocaleDateString()}`, margin, yPosition);
    yPosition += 15;

    // Score Section
    pdf.setFontSize(14);
    pdf.text('Overall Performance', margin, yPosition);
    yPosition += lineHeight;

    pdf.setFontSize(11);
    pdf.text(`Score: ${result.score}/${result.percentage}%`, margin, yPosition);
    yPosition += lineHeight;
    pdf.text(`Grade: ${result.grade}`, margin, yPosition);
    yPosition += lineHeight;
    pdf.text(`Status: ${result.status.toUpperCase()}`, margin, yPosition);
    yPosition += 15;

    // AI Analysis
    if (result.aiAnalysis) {
      pdf.setFontSize(14);
      pdf.text('AI Analysis Report', margin, yPosition);
      yPosition += lineHeight;

      pdf.setFontSize(11);
      pdf.text('Strengths:', margin, yPosition);
      yPosition += lineHeight;
      result.aiAnalysis.strengths.forEach((strength) => {
        if (yPosition > pageHeight - margin) {
          pdf.addPage();
          yPosition = margin;
        }
        pdf.text(`• ${strength}`, margin + 5, yPosition);
        yPosition += lineHeight;
      });

      yPosition += 5;
      pdf.text('Areas for Improvement:', margin, yPosition);
      yPosition += lineHeight;
      result.aiAnalysis.weaknesses.forEach((weakness) => {
        if (yPosition > pageHeight - margin) {
          pdf.addPage();
          yPosition = margin;
        }
        pdf.text(`• ${weakness}`, margin + 5, yPosition);
        yPosition += lineHeight;
      });

      yPosition += 5;
      pdf.text('Recommendations:', margin, yPosition);
      yPosition += lineHeight;
      result.aiAnalysis.recommendations.forEach((rec) => {
        if (yPosition > pageHeight - margin) {
          pdf.addPage();
          yPosition = margin;
        }
        pdf.text(`• ${rec}`, margin + 5, yPosition);
        yPosition += lineHeight;
      });
    }

    pdf.save(`detailed_result_${studentName}_${new Date().getTime()}.pdf`);
  }

  static async captureScreenshot(elementId: string): Promise<string> {
    const element = document.getElementById(elementId);
    if (!element) return '';

    const canvas = await html2canvas(element, {
      scale: 1,
      logging: false,
      useCORS: true,
    });

    return canvas.toDataURL('image/jpeg', 0.8);
  }
}
