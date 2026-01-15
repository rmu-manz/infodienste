
// @ts-ignore
import html2canvas from 'html2canvas';
// @ts-ignore
import { jsPDF } from 'jspdf';
import { FormData } from '../types';

export const exportToPdf = async (element: HTMLElement, data: FormData): Promise<void> => {
    try {
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff',
            ignoreElements: (el: Element) => el.hasAttribute('data-html2canvas-ignore')
        });

        const imgData = canvas.toDataURL('image/png');
        const pdfWidth = 210;
        const componentWidth = canvas.width;
        const componentHeight = canvas.height;
        const pdfHeight = (componentHeight * pdfWidth) / componentWidth;

        const pdf = new jsPDF(pdfHeight > 297 ? 'p' : 'l', 'mm', [pdfWidth, pdfHeight]);
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`MANZ_Bestellung_${data.titel}_${data.nachname}.pdf`);
    } catch (error) {
        console.error("Error generating PDF", error);
        throw error;
    }
};
