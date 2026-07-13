import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FileText, Search, BookOpen } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Card from '../components/Card';
import PDFViewer from '../components/PDFViewer';
import Loader from '../components/Loader';

interface PDFDoc {
  _id: string;
  title: string;
  fileUrl: string;
  category: string;
}

export const PDFsList: React.FC = () => {
  const [pdfs, setPdfs] = useState<PDFDoc[]>([]);
  const [selectedPdf, setSelectedPdf] = useState<PDFDoc | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchPDFs = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/pdfs`);
        setPdfs(res.data);
        if (res.data.length > 0) {
          setSelectedPdf(res.data[0]);
        }
      } catch (err) {
        const mockPDFs = [
          {
            _id: 'pdf1',
            title: "Guide de Survie du Développeur JavaScript",
            fileUrl: "https://www.w3.org/TR/html52/html52.pdf",
            category: "JavaScript"
          },
          {
            _id: 'pdf2',
            title: "Cheat Sheet CSS Flexbox & Grid par l'exemple",
            fileUrl: "https://www.w3.org/Style/CSS/Test/CSS3/Selectors/current/index.html",
            category: "CSS"
          }
        ];
        setPdfs(mockPDFs);
        setSelectedPdf(mockPDFs[0]);
      } finally {
        setLoading(false);
      }
    };

    fetchPDFs();
  }, []);

  const filteredPdfs = pdfs.filter(pdf => 
    pdf.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pdf.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex min-h-screen bg-black items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-black text-white font-content">
      <Sidebar />

      <main className="flex-grow p-8 md:p-12 overflow-y-auto flex flex-col xl:flex-row gap-8">
        <div className="w-full xl:w-96 shrink-0 flex flex-col gap-6">
          <div>
            <span className="text-apple-blue font-bold text-xs tracking-widest uppercase flex items-center gap-1.5 mb-2">
              <BookOpen className="w-4 h-4" /> Bibliothèque
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Ressources PDF</h1>
            <p className="text-apple-gray text-sm font-light mt-1">Lisez, étudiez et téléchargez vos fiches de cours.</p>
          </div>

          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-apple-gray" />
            <input
              type="text"
              placeholder="Rechercher une fiche ou technologie..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full glass-panel pl-10 pr-4 py-2.5 rounded-xl text-sm text-white focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-3">
            {filteredPdfs.map((pdf) => (
              <Card
                key={pdf._id}
                onClick={() => setSelectedPdf(pdf)}
                hoverEffect={selectedPdf?._id !== pdf._id}
                className={`flex gap-4 p-4 items-center transition-all ${selectedPdf?._id === pdf._id ? 'border-apple-blue bg-apple-blue/5' : ''}`}
              >
                <div className="p-3 bg-red-500/10 text-red-500 rounded-xl">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="truncate">
                  <h3 className="font-bold text-sm text-white truncate">{pdf.title}</h3>
                  <span className="text-[10px] uppercase text-apple-blue font-bold tracking-widest mt-1 inline-block">
                    {pdf.category}
                  </span>
                </div>
              </Card>
            ))}

            {filteredPdfs.length === 0 && (
              <p className="text-apple-gray text-sm text-center py-8">Aucun PDF correspondant trouvé.</p>
            )}
          </div>
        </div>

        <div className="flex-grow">
          {selectedPdf ? (
            <PDFViewer title={selectedPdf.title} fileUrl={selectedPdf.fileUrl} />
          ) : (
            <div className="flex items-center justify-center min-h-[400px]">
              <p className="text-apple-gray">Sélectionnez une ressource PDF à afficher.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
export default PDFsList;
