import PDFDocument from 'pdfkit';
import fs from 'fs';

export async function generateVisitSummary({ filePath, patient, doctor, appointment, notes, meds = [] }) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: 'A4', margin: 50 });
      const stream = fs.createWriteStream(filePath);
      doc.pipe(stream);

      doc.fontSize(20).text('Visit Summary', { align: 'center' });
      doc.moveDown();

      doc.fontSize(12).text(`Patient: ${patient?.name || '—'} (${patient?.email || '—'})`);
      doc.text(`Doctor: ${doctor?.user?.name || '—'}`);
      doc.text(`Date: ${appointment?.slotStart ? new Date(appointment.slotStart).toLocaleString() : '—'}`);
      doc.moveDown();

      doc.fontSize(14).text('Notes:');
      doc.fontSize(12).text(notes || '—');
      doc.moveDown();

      doc.fontSize(14).text('Medications:');
      if (meds && meds.length) {
        meds.forEach((m, i) => doc.fontSize(12).text(`${i + 1}. ${m}`));
      } else {
        doc.fontSize(12).text('—');
      }

      doc.end();

      stream.on('finish', () => resolve(filePath));
      stream.on('error', (err) => reject(err));
    } catch (err) {
      reject(err);
    }
  });
}
