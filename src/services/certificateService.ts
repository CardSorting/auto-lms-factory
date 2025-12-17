
import jsPDF from 'jspdf';
import type { Course } from '../types';

export const generateCertificate = (course: Course, userName: string = "Learner"): void => {
    const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [800, 600]
    });

    const width = doc.internal.pageSize.getWidth();
    const height = doc.internal.pageSize.getHeight();

    // 1. Background Design
    doc.setFillColor(15, 23, 42); // slate-950
    doc.rect(0, 0, width, height, 'F');

    // 2. Decorative Border
    doc.setDrawColor(99, 102, 241); // brand-500
    doc.setLineWidth(10);
    doc.rect(20, 20, width - 40, height - 40);

    doc.setDrawColor(168, 85, 247); // purple-500
    doc.setLineWidth(2);
    doc.rect(30, 30, width - 60, height - 60);

    // 3. Content
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(40);
    doc.text("CERTIFICATE OF COMPLETION", width / 2, 120, { align: "center" });

    doc.setFontSize(20);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(148, 163, 184); // slate-400
    doc.text("This is to certify that", width / 2, 180, { align: "center" });

    doc.setFontSize(50);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(255, 255, 255);
    doc.text(userName, width / 2, 250, { align: "center" });

    doc.setFontSize(20);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(148, 163, 184);
    doc.text("has successfully completed the course", width / 2, 310, { align: "center" });

    doc.setFontSize(32);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(99, 102, 241);
    const titleLines = doc.splitTextToSize(course.title, width - 200);
    doc.text(titleLines, width / 2, 360, { align: "center" });

    // 4. Footer Info
    doc.setFontSize(14);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(71, 85, 105); // slate-600
    const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    doc.text(`Completed on ${date}`, width / 2, 450, { align: "center" });

    doc.setFontSize(16);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(148, 163, 184);
    doc.text("Auto LMS Factory", width / 2, 520, { align: "center" });

    // 5. Digital Seal (Simple Circle)
    doc.setDrawColor(99, 102, 241);
    doc.setLineWidth(2);
    doc.circle(width - 100, height - 100, 40);
    doc.setFontSize(10);
    doc.text("VERIFIED", width - 100, height - 100, { align: "center" });

    doc.save(`${course.title.replace(/[^a-z0-9]/gi, '_')}_Certificate.pdf`);
};
