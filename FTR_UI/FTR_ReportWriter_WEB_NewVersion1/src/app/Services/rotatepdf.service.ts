
import { Injectable } from '@angular/core';
import { PDFDocument, degrees } from 'pdf-lib';

@Injectable({
    providedIn: 'root'
})
export class RotatePdfService {

    async rotatePdf(arrayBuffer: ArrayBuffer, rotateBy: number): Promise<Uint8Array> {
        // Load PDF
        const pdfDoc = await PDFDocument.load(arrayBuffer);

        // Rotate all pages
        const pages = pdfDoc.getPages();
        pages.forEach(page => {
            const currentRotation = page.getRotation().angle;
            const newRotation = (currentRotation + rotateBy) % 360;
            page.setRotation(degrees(newRotation));
        });

        // Save PDF back to bytes
        return await pdfDoc.save();
    }

    // Utility: read File → ArrayBuffer (works in Angular 7)
    readFileAsArrayBuffer(file: File): Promise<ArrayBuffer> {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as ArrayBuffer);
            reader.onerror = reject;
            reader.readAsArrayBuffer(file);
        });
    }
}

