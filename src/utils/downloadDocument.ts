import { Language } from '../data/tcraData';
import { PublicationDoc } from '../data/pagesData';
import { getMediaPdfData } from './mediaDb';
import { downloadTcraSamplePdf } from './generateSamplePdf';

/**
 * Downloads the REAL uploaded PDF binary when `doc.pdfMediaId` is linked,
 * otherwise generates and downloads the sample official PDF.
 */
export async function downloadDocumentPdf(doc: PublicationDoc, lang: Language): Promise<string> {
  if (doc.pdfMediaId) {
    const uploaded = await getMediaPdfData(doc.pdfMediaId);
    if (uploaded) {
      const a = document.createElement('a');
      a.href = uploaded.blobUrl;
      a.download = doc.pdfFileName || uploaded.filename || `${doc.refCode}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      return a.download;
    }
  }
  return downloadTcraSamplePdf(doc, lang);
}
