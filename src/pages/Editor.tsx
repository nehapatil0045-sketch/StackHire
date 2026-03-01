import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useResumeStore } from '../store/useResumeStore';
import { ResumeForm } from '../components/editor/ResumeForm';
import { ResumePreview } from '../components/preview/ResumePreview';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Label } from '../components/ui/Label';
import { Download, Save, Eye, EyeOff, Layout as LayoutIcon, ChevronLeft, Check, Loader2, Search } from 'lucide-react';
import { cn } from '../lib/utils';
import { TemplateId } from '../types/resume';

export const Editor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { resumes, currentResume, setCurrentResume, updateCurrentResume } = useResumeStore();
  const [showPreview, setShowPreview] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [templateSearch, setTemplateSearch] = useState('');
  const printRef = useRef<HTMLDivElement>(null);

  const handleExportPDF = async () => {
    if (!currentResume || !printRef.current) return;

    setIsExporting(true);
    try {
      // Collect all stylesheets from the page
      const styleSheets = Array.from(document.styleSheets);
      let cssText = '';
      for (const sheet of styleSheets) {
        try {
          const rules = Array.from(sheet.cssRules);
          cssText += rules.map(rule => rule.cssText).join('\n');
        } catch (e) {
          // Cross-origin stylesheets can't be read; fetch them instead
          if (sheet.href) {
            try {
              const resp = await fetch(sheet.href);
              cssText += await resp.text();
            } catch (_) {
              // Skip inaccessible stylesheets
            }
          }
        }
      }

      // Get the resume HTML from the hidden print container
      const resumeHtml = printRef.current.innerHTML;

      // Open a new window with just the resume content for clean printing
      const printWindow = window.open('', '_blank', 'width=800,height=1123');
      if (!printWindow) {
        // Popup blocked — fall back to window.print()
        window.print();
        return;
      }

      printWindow.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${currentResume.title} - Resume</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <style>${cssText}</style>
  <style>
    @page { size: A4; margin: 0; }
    *, *::before, *::after { box-sizing: border-box; }
    html, body { 
      margin: 0; padding: 0; background: white; 
      width: 210mm; min-height: 297mm;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    body { font-family: "Inter", ui-sans-serif, system-ui, sans-serif; }
    .print-only { display: block !important; }
    /* Remove any max-width constraints for print */
    .max-w-\\[800px\\] { max-width: none !important; }
  </style>
</head>
<body>
  ${resumeHtml}
</body>
</html>`);
      printWindow.document.close();

      // Wait for fonts and content to load, then trigger print
      printWindow.onload = () => {
        setTimeout(() => {
          printWindow.focus();
          printWindow.print();
          // Close the window after printing (or cancelling)
          printWindow.onafterprint = () => printWindow.close();
        }, 500);
      };
    } catch (error) {
      console.error('PDF export failed:', error);
      // Fallback to window.print()
      window.print();
    } finally {
      setIsExporting(false);
    }
  };

  useEffect(() => {
    if (id) {
      const resume = resumes.find((r) => r.id === id);
      if (resume) {
        setCurrentResume(resume);
      } else {
        navigate('/');
      }
    }
  }, [id, resumes, setCurrentResume, navigate]);

  if (!currentResume) return null;

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
    }, 1000);
  };

  const templates: { id: TemplateId; name: string; color: string; description: string }[] = [
    { id: 'modern', name: 'Modern', color: 'bg-brutal-yellow', description: 'Bold & structured' },
    { id: 'minimal', name: 'Minimal', color: 'bg-brutal-blue', description: 'Clean & simple' },
    { id: 'sidebar', name: 'Sidebar', color: 'bg-brutal-black', description: 'Two-column layout' },
    { id: 'compact', name: 'Compact', color: 'bg-brutal-green', description: 'Space-efficient' },
    { id: 'brutalism', name: 'Brutalism', color: 'bg-black', description: 'Raw & aggressive' },
    { id: 'neo-brutalism', name: 'Neo-Brutal', color: 'bg-[#FF6B6B]', description: 'Colorful & playful' },
    { id: 'glassmorphism', name: 'Glass', color: 'bg-[#667eea]', description: 'Frosted glass effect' },
    { id: 'gradient', name: 'Gradient', color: 'bg-[#2C5364]', description: 'Smooth gradients' },
    { id: 'retro', name: 'Retro', color: 'bg-[#8B4513]', description: 'Vintage aesthetic' },
    { id: 'corporate', name: 'Corporate', color: 'bg-[#1e3a5f]', description: 'Professional corporate' },
    { id: 'creative', name: 'Creative', color: 'bg-[#FF6B6B]', description: 'Colorful artistic' },
    { id: 'minimalist', name: 'Minimalist', color: 'bg-gray-500', description: 'Ultra clean B&W' },
    { id: 'hacker', name: 'Hacker', color: 'bg-green-600', description: 'Terminal aesthetic' },
    { id: 'academic', name: 'Academic', color: 'bg-gray-700', description: 'Scholarly formal' },
    { id: 'executive', name: 'Executive', color: 'bg-[#d4af37]', description: 'Premium elegant' },
    { id: 'startup', name: 'Startup', color: 'bg-indigo-600', description: 'Modern tech' },
    { id: 'print-friendly', name: 'Print', color: 'bg-gray-400', description: 'Ink-saving' },
    { id: 'infographic', name: 'Infographic', color: 'bg-[#e11d48]', description: 'Visual icons' },
    { id: 'timeline', name: 'Timeline', color: 'bg-gray-600', description: 'Chronological' },
    { id: 'elegant', name: 'Elegant', color: 'bg-[#f5f0e8]', description: 'Sophisticated serif' },
    { id: 'neon', name: 'Neon', color: 'bg-[#0a0a0f]', description: 'Cyberpunk glow' },
    { id: 'nordic', name: 'Nordic', color: 'bg-gray-200', description: 'Scandinavian' },
    { id: 'luxury', name: 'Luxury', color: 'bg-[#1a1a1a]', description: 'Gold premium' },
    { id: 'vibrant', name: 'Vibrant', color: 'bg-[#FF6B6B]', description: 'Bold colorful' },
    { id: 'zen', name: 'Zen', color: 'bg-[#a8e6cf]', description: 'Calm nature' },
    { id: 'bold', name: 'Bold', color: 'bg-black', description: 'High contrast' },
    { id: 'ethereal', name: 'Ethereal', color: 'bg-[#fdfbf7]', description: 'Dreamy pastel' },
    { id: 'tech', name: 'Tech', color: 'bg-[#0f172a]', description: 'IDE aesthetic' },
    { id: 'vogue', name: 'Vogue', color: 'bg-[#fafafa]', description: 'Fashion magazine' },
    { id: 'minimalist-pro', name: 'Minimalist Pro', color: 'bg-gray-100', description: 'Clean modern design' },
    { id: 'executive-plus', name: 'Executive Plus', color: 'bg-slate-800', description: 'Premium dark theme' },
    { id: 'creative-modern', name: 'Creative Modern', color: 'bg-gradient-to-r from-pink-500 to-purple-500', description: 'Colorful gradient' },
    { id: 'elegant-serif', name: 'Elegant Serif', color: 'bg-[#fdfbf7]', description: 'Classic serif typography' },
    { id: 'dark-professional', name: 'Dark Professional', color: 'bg-[#1a1a2e]', description: 'Sleek dark theme' },
    { id: 'clean-professional', name: 'Clean Pro', color: 'bg-white', description: 'Simple professional' },
    { id: 'two-column-pro', name: 'Two Column Pro', color: 'bg-slate-800', description: 'Sidebar layout' },
    { id: 'header-focus', name: 'Header Focus', color: 'bg-black', description: 'Bold header design' },
    { id: 'classic-professional', name: 'Classic Pro', color: 'bg-gray-100', description: 'Traditional layout' },
    { id: 'sleek-professional', name: 'Sleek Pro', color: 'bg-blue-600', description: 'Modern blue design' },
    { id: 'bold-modern', name: 'Bold Modern', color: 'bg-gray-900', description: 'Bold typography' },
    { id: 'professional-dark', name: 'Professional Dark', color: 'bg-slate-900', description: 'Dark cyan accent' },
    { id: 'premium-executive', name: 'Premium Executive', color: 'bg-slate-800', description: 'Executive gold accent' },
    { id: 'corporate-blue', name: 'Corporate Blue', color: 'bg-blue-800', description: 'Corporate blue theme' },
    { id: 'modern-elegant', name: 'Modern Elegant', color: 'bg-gray-50', description: 'Modern elegant design' },
    { id: 'simple-clean', name: 'Simple Clean', color: 'bg-white', description: 'Simple clean layout' },
    { id: 'professional-minimal', name: 'Professional Minimal', color: 'bg-indigo-50', description: 'Minimal indigo accent' },
    { id: 'lavender-professional', name: 'Lavender Pro', color: 'bg-purple-100', description: 'Lavender professional' },
    { id: 'clean-corporate', name: 'Clean Corporate', color: 'bg-slate-100', description: 'Clean corporate style' },
    { id: 'sage-professional', name: 'Sage Professional', color: 'bg-emerald-50', description: 'Sage green accent' },
    { id: 'plum-professional', name: 'Plum Professional', color: 'bg-rose-100', description: 'Rose plum accent' },
    { id: 'midnight-professional', name: 'Midnight Professional', color: 'bg-gray-900', description: 'Midnight dark theme' },
    { id: 'gold-premium', name: 'Gold Premium', color: 'bg-amber-100', description: 'Gold premium accent' },
    { id: 'teal-professional', name: 'Teal Professional', color: 'bg-teal-50', description: 'Teal professional' },
    { id: 'fresh-green', name: 'Fresh Green', color: 'bg-green-50', description: 'Fresh green accent' },
    { id: 'steel-blue', name: 'Steel Blue', color: 'bg-blue-100', description: 'Steel blue theme' },
    { id: 'ocean-blue', name: 'Ocean Blue', color: 'bg-cyan-50', description: 'Ocean blue accent' },
    { id: 'maroon-professional', name: 'Maroon Professional', color: 'bg-red-100', description: 'Maroon professional' },
    { id: 'coral-professional', name: 'Coral Professional', color: 'bg-orange-100', description: 'Coral accent theme' },
    { id: 'violet-professional', name: 'Violet Professional', color: 'bg-violet-100', description: 'Violet accent theme' },
    { id: 'ultra-neo-brutalism', name: 'Ultra Neo-Brutalism', color: 'bg-red-500', description: 'Bold brutalist design' },
    { id: 'quantum-glassmorphism', name: 'Quantum Glass', color: 'bg-gradient-to-br from-purple-900 to-black', description: 'Glassmorphism effect' },
    { id: 'cyberpunk-ai', name: 'Cyberpunk AI', color: 'bg-[#0a0a0f]', description: 'Cyberpunk terminal style' },
    { id: 'hyper-minimal-bento', name: 'Bento Grid', color: 'bg-neutral-100', description: 'Minimal bento grid' },
    { id: 'dark-matter-luxury', name: 'Dark Matter', color: 'bg-[#0d0d0d]', description: 'Luxury dark theme' },
    { id: 'aurora-gradient', name: 'Aurora Gradient', color: 'bg-gradient-to-br from-indigo-900 to-pink-800', description: 'Aurora borealis colors' },
    { id: 'holographic-future', name: 'Holographic Future', color: 'bg-gradient-to-br from-cyan-400 to-purple-600', description: 'Holographic futuristic' },
    { id: 'supreme-motion', name: 'Supreme Motion', color: 'bg-black', description: 'Motion-inspired design' },
    { id: 'elite-monochrome', name: 'Elite Monochrome', color: 'bg-neutral-50', description: 'Elite monochrome style' },
    { id: 'titan-saa', name: 'Titan SaaS', color: 'bg-slate-900', description: 'SaaS dashboard style' },
    { id: 'neon-grid-matrix', name: 'Neon Matrix', color: 'bg-black', description: 'Matrix neon grid' },
    { id: 'obsidian-premium', name: 'Obsidian Premium', color: 'bg-[#1a1a2e]', description: 'Obsidian dark theme' },
    { id: 'liquid-metal', name: 'Liquid Metal', color: 'bg-gradient-to-br from-slate-200 to-slate-400', description: 'Metallic silver effect' },
    { id: 'plasma-glow', name: 'Plasma Glow', color: 'bg-[#0f0c29]', description: 'Plasma glow effect' },
    { id: 'infinity-scroll', name: 'Infinity Scroll', color: 'bg-gradient-to-r from-pink-300 to-indigo-300', description: 'Colorful gradient' },
    { id: 'cosmic-parallax', name: 'Cosmic Parallax', color: 'bg-gradient-to-b from-[#1e1e2f] to-[#0d0d1a]', description: 'Cosmic space theme' },
    { id: 'velvet-shadow', name: 'Velvet Shadow', color: 'bg-gradient-to-br from-purple-900 to-slate-900', description: 'Velvet dark theme' },
    { id: 'frosted-neon-glass', name: 'Frosted Neon', color: 'bg-gradient-to-br from-cyan-200 to-purple-200', description: 'Frosted glass effect' },
    { id: 'apex-developer', name: 'Apex Developer', color: 'bg-[#0d1117]', description: 'Developer terminal style' },
    { id: 'galaxy-warp', name: 'Galaxy Warp', color: 'bg-gradient-to-br from-indigo-950 to-black', description: 'Galaxy warp effect' },
    { id: 'executive-prime', name: 'Executive Prime', color: 'bg-gradient-to-br from-gray-100 to-gray-200', description: 'Executive prime design' },
    { id: 'obsidian-elite', name: 'Obsidian Elite', color: 'bg-[#0a0a0a]', description: 'Obsidian elite dark' },
    { id: 'apex-corporate', name: 'Apex Corporate', color: 'bg-blue-50', description: 'Apex corporate style' },
    { id: 'titanium-minimal', name: 'Titanium Minimal', color: 'bg-white', description: 'Titanium minimal design' },
    { id: 'monarch-professional', name: 'Monarch Professional', color: 'bg-gradient-to-br from-amber-50 to-yellow-100', description: 'Monarch professional' },
    { id: 'quantum-cv', name: 'Quantum CV', color: 'bg-gradient-to-br from-blue-900 to-indigo-950', description: 'Quantum CV theme' },
    { id: 'prestige-black', name: 'Prestige Black', color: 'bg-black', description: 'Prestige black theme' },
    { id: 'royal-grid', name: 'Royal Grid', color: 'bg-yellow-50', description: 'Royal grid design' },
    { id: 'zenith-one-page', name: 'Zenith One-Page', color: 'bg-slate-50', description: 'Zenith one-page theme' },
    { id: 'atlas-executive', name: 'Atlas Executive', color: 'bg-gray-100', description: 'Atlas executive style' },
    { id: 'platinum-profile', name: 'Platinum Profile', color: 'bg-gradient-to-br from-gray-200 to-white', description: 'Platinum profile design' },
    { id: 'dark-matter-cv', name: 'Dark Matter CV', color: 'bg-[#1a1a1a]', description: 'Dark matter CV theme' },
    { id: 'nova-career', name: 'Nova Career Sheet', color: 'bg-gradient-to-r from-orange-400 to-pink-500', description: 'Nova career sheet' },
    { id: 'infinity-clean', name: 'Infinity Clean', color: 'bg-white', description: 'Infinity clean design' },
    { id: 'summit-pro-resume', name: 'Summit Pro Resume', color: 'bg-gradient-to-b from-gray-50 to-gray-200', description: 'Summit pro resume' },
    { id: 'aurora-modern-cv', name: 'Aurora Modern CV', color: 'bg-gradient-to-br from-violet-100 to-fuchsia-100', description: 'Aurora modern CV' },
    { id: 'elite-sidebar', name: 'Elite Sidebar Layout', color: 'bg-gray-50', description: 'Elite sidebar layout' },
    { id: 'sovereign-classic', name: 'Sovereign Classic', color: 'bg-gray-100', description: 'Sovereign classic theme' },
    { id: 'visionary-portfolio', name: 'Visionary Portfolio Resume', color: 'bg-gradient-to-br from-violet-600 to-indigo-700', description: 'Visionary portfolio' },
    { id: 'empire-executive', name: 'Empire Executive CV', color: 'bg-gradient-to-br from-gray-900 to-black', description: 'Empire executive CV' },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)]">
      {/* Print-only resume - used for PDF export and print */}
      <div className="print-only" ref={printRef}>
        <ResumePreview data={currentResume} isPrintMode />
      </div>

      {/* Main UI - hidden when printing */}
      <div className="no-print flex flex-col h-full">
        {/* Editor Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
              <ChevronLeft size={24} />
            </Button>
            <div>
              <Label className="mb-0 text-[10px] opacity-50">Resume Title</Label>
              <Input
                value={currentResume.title}
                onChange={(e) => updateCurrentResume({ title: e.target.value })}
                className="text-xl font-display font-black uppercase h-auto py-1 px-2 border-2 focus:bg-brutal-yellow/5"
              />
              <div className="relative mt-1">
                <button
                  onClick={() => { setShowTemplates(!showTemplates); if (!showTemplates) setTemplateSearch(''); }}
                  className="text-xs font-bold opacity-50 uppercase hover:opacity-100 flex items-center gap-1"
                >
                  Template: {currentResume.template}
                  <LayoutIcon size={12} />
                </button>

                {showTemplates && (
                  <div className="absolute top-full left-0 mt-2 w-[500px] bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-50 p-3">
                    <div className="relative mb-2">
                      <Search size={14} className="absolute left-2 top-1/2 -translate-y-1/2 opacity-40" />
                      <input
                        type="text"
                        placeholder="Search templates..."
                        value={templateSearch}
                        onChange={(e) => setTemplateSearch(e.target.value)}
                        className="w-full pl-8 pr-3 py-2 text-xs font-bold border-2 border-black focus:outline-none focus:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                      />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-wider opacity-40 mb-2 px-1">Choose Template</p>
                    <div className="grid grid-cols-4 gap-2 max-h-[350px] overflow-y-auto">
                      {templates.filter(t =>
                        t.name.toLowerCase().includes(templateSearch.toLowerCase()) ||
                        t.description.toLowerCase().includes(templateSearch.toLowerCase())
                      ).map((t) => (
                        <button
                          key={t.id}
                          onClick={() => {
                            updateCurrentResume({ template: t.id });
                            setShowTemplates(false);
                            setTemplateSearch('');
                          }}
                          className={cn(
                            "text-left px-2 py-2 text-[10px] font-bold uppercase flex flex-col items-start gap-1 hover:bg-black/5 border-2 border-transparent transition-all",
                            currentResume.template === t.id && "border-black bg-brutal-yellow/20"
                          )}
                        >
                          <div className="flex items-center gap-1.5 w-full">
                            <div className={cn("w-3 h-3 border-2 border-black shrink-0", t.color)} />
                            <span className="truncate">{t.name}</span>
                            {currentResume.template === t.id && <Check size={10} className="ml-auto shrink-0" />}
                          </div>
                          <span className="text-[8px] font-medium normal-case opacity-50 leading-tight">{t.description}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <Button
              variant="outline"
              size="md"
              className="flex-1 md:flex-none gap-2"
              onClick={() => setShowPreview(!showPreview)}
            >
              {showPreview ? <EyeOff size={18} /> : <Eye size={18} />}
              {showPreview ? 'Hide Preview' : 'Show Preview'}
            </Button>
            <Button
              variant="secondary"
              size="md"
              className="flex-1 md:flex-none gap-2"
              onClick={handleSave}
              disabled={isSaving}
            >
              <Save size={18} />
              {isSaving ? 'Saving...' : 'Save'}
            </Button>
            <Button
              variant="primary"
              size="md"
              className="flex-1 md:flex-none gap-2"
              onClick={handleExportPDF}
              disabled={isExporting}
            >
              {isExporting ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
              {isExporting ? 'Exporting...' : 'Export PDF'}
            </Button>
          </div>
        </div>

        {/* Main Editor Area */}
        <div className="flex-1 flex gap-8 min-h-0">
          {/* Left Side: Form */}
          <div className={cn(
            "flex-1 overflow-y-auto pr-4 custom-scrollbar",
            !showPreview && "max-w-4xl mx-auto w-full",
            showPreview && "hidden lg:block"
          )}>
            <ResumeForm />
          </div>

          {/* Right Side: Preview - visible on all screen sizes when toggled */}
          {showPreview && (
            <div className="flex-1 bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-y-auto p-4 lg:p-8 custom-scrollbar">
              <ResumePreview data={currentResume} />
            </div>
          )}
        </div>

        {/* Mobile Preview Toggle (Floating) */}
        <div className="lg:hidden fixed bottom-8 right-8 z-50">
          <Button
            variant="primary"
            size="icon"
            className="w-16 h-16 rounded-full shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
            onClick={() => setShowPreview(!showPreview)}
          >
            {showPreview ? <EyeOff size={28} /> : <Eye size={28} />}
          </Button>
        </div>
      </div>
    </div>
  );
};
