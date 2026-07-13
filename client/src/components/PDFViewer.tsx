import React, { useState } from 'react';
import { ZoomIn, ZoomOut, Bookmark, Moon, Sun, Download } from 'lucide-react';

interface PDFViewerProps {
  title: string;
  fileUrl: string;
}

export const PDFViewer: React.FC<PDFViewerProps> = ({
  title,
  fileUrl
}) => {
  const [zoom, setZoom] = useState(100);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [currentPage] = useState(1);

  const toggleBookmark = () => {
    if (bookmarks.includes(currentPage)) {
      setBookmarks(bookmarks.filter(p => p !== currentPage));
    } else {
      setBookmarks([...bookmarks, currentPage]);
    }
  };

  return (
    <div className={`flex flex-col h-full rounded-3xl overflow-hidden glass-panel ${isDarkMode ? 'bg-black' : 'bg-white text-apple-dark'}`}>
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div>
          <h3 className="font-bold text-base line-clamp-1">{title}</h3>
          <p className="text-xs text-apple-gray">Page {currentPage}</p>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setZoom(prev => Math.max(prev - 10, 50))}
            className="p-1.5 rounded-lg text-apple-gray hover:text-white transition-colors"
          >
            <ZoomOut className="w-5 h-5" />
          </button>
          <span className="text-xs font-mono">{zoom}%</span>
          <button 
            onClick={() => setZoom(prev => Math.min(prev + 10, 200))}
            className="p-1.5 rounded-lg text-apple-gray hover:text-white transition-colors"
          >
            <ZoomIn className="w-5 h-5" />
          </button>

          <div className="h-4 w-[1px] bg-white/10 mx-1" />

          <button 
            onClick={toggleBookmark}
            className={`p-1.5 rounded-lg transition-colors ${bookmarks.includes(currentPage) ? 'text-apple-blue' : 'text-apple-gray hover:text-white'}`}
          >
            <Bookmark className="w-5 h-5" />
          </button>

          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-1.5 rounded-lg text-apple-gray hover:text-white transition-colors"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <a 
            href={fileUrl} 
            download
            className="p-1.5 rounded-lg text-apple-gray hover:text-white transition-colors"
          >
            <Download className="w-5 h-5" />
          </a>
        </div>
      </div>

      <div className="flex-grow p-8 flex items-center justify-center min-h-[400px] overflow-auto">
        <div 
          className="aspect-[1/1.414] w-full max-w-lg glass-panel flex flex-col justify-between p-8 rounded-2xl relative"
          style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'center center', transition: 'transform 0.2s ease-out' }}
        >
          <div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs tracking-widest uppercase text-apple-blue font-bold">Ressource Académique</span>
              {bookmarks.includes(currentPage) && <Bookmark className="w-5 h-5 text-apple-blue fill-apple-blue" />}
            </div>
            <h1 className="text-2xl font-bold tracking-tight mb-4">{title}</h1>
            <p className="text-sm text-apple-gray leading-relaxed">
              Ceci est un aperçu interactif du document PDF. Vous pouvez télécharger le document complet en utilisant le bouton de téléchargement ou configurer des signets pour les chapitres à retenir.
            </p>
          </div>
          <div className="text-center text-xs text-apple-gray/50 border-t border-white/5 pt-4">
            My.Perfect|Academia © 2026
          </div>
        </div>
      </div>
    </div>
  );
};
export default PDFViewer;
