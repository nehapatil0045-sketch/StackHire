import React, { Suspense } from 'react';
import { ResumeData } from '../../types/resume';
const ModernTemplate = React.lazy(() => import('./templates/ModernTemplate').then(m => ({ default: m.ModernTemplate })));
const MinimalTemplate = React.lazy(() => import('./templates/MinimalTemplate').then(m => ({ default: m.MinimalTemplate })));
const SidebarTemplate = React.lazy(() => import('./templates/SidebarTemplate').then(m => ({ default: m.SidebarTemplate })));
const CompactTemplate = React.lazy(() => import('./templates/CompactTemplate').then(m => ({ default: m.CompactTemplate })));
const BrutalismTemplate = React.lazy(() => import('./templates/BrutalismTemplate').then(m => ({ default: m.BrutalismTemplate })));
const NeoBrutalismTemplate = React.lazy(() => import('./templates/NeoBrutalismTemplate').then(m => ({ default: m.NeoBrutalismTemplate })));
const GlassmorphismTemplate = React.lazy(() => import('./templates/GlassmorphismTemplate').then(m => ({ default: m.GlassmorphismTemplate })));
const GradientTemplate = React.lazy(() => import('./templates/GradientTemplate').then(m => ({ default: m.GradientTemplate })));
const RetroTemplate = React.lazy(() => import('./templates/RetroTemplate').then(m => ({ default: m.RetroTemplate })));
const CorporateTemplate = React.lazy(() => import('./templates/CorporateTemplate').then(m => ({ default: m.CorporateTemplate })));
const CreativeTemplate = React.lazy(() => import('./templates/CreativeTemplate').then(m => ({ default: m.CreativeTemplate })));
const MinimalistTemplate = React.lazy(() => import('./templates/MinimalistTemplate').then(m => ({ default: m.MinimalistTemplate })));
const HackerTemplate = React.lazy(() => import('./templates/HackerTemplate').then(m => ({ default: m.HackerTemplate })));
const AcademicTemplate = React.lazy(() => import('./templates/AcademicTemplate').then(m => ({ default: m.AcademicTemplate })));
const ExecutiveTemplate = React.lazy(() => import('./templates/ExecutiveTemplate').then(m => ({ default: m.ExecutiveTemplate })));
const StartupTemplate = React.lazy(() => import('./templates/StartupTemplate').then(m => ({ default: m.StartupTemplate })));
const PrintFriendlyTemplate = React.lazy(() => import('./templates/PrintFriendlyTemplate').then(m => ({ default: m.PrintFriendlyTemplate })));
const InfographicTemplate = React.lazy(() => import('./templates/InfographicTemplate').then(m => ({ default: m.InfographicTemplate })));
const TimelineTemplate = React.lazy(() => import('./templates/TimelineTemplate').then(m => ({ default: m.TimelineTemplate })));
const ElegantTemplate = React.lazy(() => import('./templates/ElegantTemplate').then(m => ({ default: m.ElegantTemplate })));
const NeonTemplate = React.lazy(() => import('./templates/NeonTemplate').then(m => ({ default: m.NeonTemplate })));
const NordicTemplate = React.lazy(() => import('./templates/NordicTemplate').then(m => ({ default: m.NordicTemplate })));
const LuxuryTemplate = React.lazy(() => import('./templates/LuxuryTemplate').then(m => ({ default: m.LuxuryTemplate })));
const VibrantTemplate = React.lazy(() => import('./templates/VibrantTemplate').then(m => ({ default: m.VibrantTemplate })));
const ZenTemplate = React.lazy(() => import('./templates/ZenTemplate').then(m => ({ default: m.ZenTemplate })));
const BoldTemplate = React.lazy(() => import('./templates/BoldTemplate').then(m => ({ default: m.BoldTemplate })));
const EtherealTemplate = React.lazy(() => import('./templates/EtherealTemplate').then(m => ({ default: m.EtherealTemplate })));
const TechTemplate = React.lazy(() => import('./templates/TechTemplate').then(m => ({ default: m.TechTemplate })));
const VogueTemplate = React.lazy(() => import('./templates/VogueTemplate').then(m => ({ default: m.VogueTemplate })));
const MinimalistProTemplate = React.lazy(() => import('./templates/MinimalistProTemplate').then(m => ({ default: m.MinimalistProTemplate })));
const ExecutivePlusTemplate = React.lazy(() => import('./templates/ExecutivePlusTemplate').then(m => ({ default: m.ExecutivePlusTemplate })));
const CreativeModernTemplate = React.lazy(() => import('./templates/CreativeModernTemplate').then(m => ({ default: m.CreativeModernTemplate })));
const ElegantSerifTemplate = React.lazy(() => import('./templates/ElegantSerifTemplate').then(m => ({ default: m.ElegantSerifTemplate })));
const DarkProfessionalTemplate = React.lazy(() => import('./templates/DarkProfessionalTemplate').then(m => ({ default: m.DarkProfessionalTemplate })));
const CleanProfessionalTemplate = React.lazy(() => import('./templates/CleanProfessionalTemplate').then(m => ({ default: m.CleanProfessionalTemplate })));
const TwoColumnProTemplate = React.lazy(() => import('./templates/TwoColumnProTemplate').then(m => ({ default: m.TwoColumnProTemplate })));
const HeaderFocusTemplate = React.lazy(() => import('./templates/HeaderFocusTemplate').then(m => ({ default: m.HeaderFocusTemplate })));
const ClassicProfessionalTemplate = React.lazy(() => import('./templates/ClassicProfessionalTemplate').then(m => ({ default: m.ClassicProfessionalTemplate })));
const SleekProfessionalTemplate = React.lazy(() => import('./templates/SleekProfessionalTemplate').then(m => ({ default: m.SleekProfessionalTemplate })));
const BoldModernTemplate = React.lazy(() => import('./templates/BoldModernTemplate').then(m => ({ default: m.BoldModernTemplate })));
const ProfessionalDarkTemplate = React.lazy(() => import('./templates/ProfessionalDarkTemplate').then(m => ({ default: m.ProfessionalDarkTemplate })));
const PremiumExecutiveTemplate = React.lazy(() => import('./templates/PremiumExecutiveTemplate').then(m => ({ default: m.PremiumExecutiveTemplate })));
const CorporateBlueTemplate = React.lazy(() => import('./templates/CorporateBlueTemplate').then(m => ({ default: m.CorporateBlueTemplate })));
const ModernElegantTemplate = React.lazy(() => import('./templates/ModernElegantTemplate').then(m => ({ default: m.ModernElegantTemplate })));
const SimpleCleanTemplate = React.lazy(() => import('./templates/SimpleCleanTemplate').then(m => ({ default: m.SimpleCleanTemplate })));
const ProfessionalMinimalTemplate = React.lazy(() => import('./templates/ProfessionalMinimalTemplate').then(m => ({ default: m.ProfessionalMinimalTemplate })));
const LavenderProfessionalTemplate = React.lazy(() => import('./templates/LavenderProfessionalTemplate').then(m => ({ default: m.LavenderProfessionalTemplate })));
const CleanCorporateTemplate = React.lazy(() => import('./templates/CleanCorporateTemplate').then(m => ({ default: m.CleanCorporateTemplate })));
const SageProfessionalTemplate = React.lazy(() => import('./templates/SageProfessionalTemplate').then(m => ({ default: m.SageProfessionalTemplate })));
const PlumProfessionalTemplate = React.lazy(() => import('./templates/PlumProfessionalTemplate').then(m => ({ default: m.PlumProfessionalTemplate })));
const MidnightProfessionalTemplate = React.lazy(() => import('./templates/MidnightProfessionalTemplate').then(m => ({ default: m.MidnightProfessionalTemplate })));
const GoldPremiumTemplate = React.lazy(() => import('./templates/GoldPremiumTemplate').then(m => ({ default: m.GoldPremiumTemplate })));
const TealProfessionalTemplate = React.lazy(() => import('./templates/TealProfessionalTemplate').then(m => ({ default: m.TealProfessionalTemplate })));
const FreshGreenTemplate = React.lazy(() => import('./templates/FreshGreenTemplate').then(m => ({ default: m.FreshGreenTemplate })));
const SteelBlueTemplate = React.lazy(() => import('./templates/SteelBlueTemplate').then(m => ({ default: m.SteelBlueTemplate })));
const OceanBlueTemplate = React.lazy(() => import('./templates/OceanBlueTemplate').then(m => ({ default: m.OceanBlueTemplate })));
const MaroonProfessionalTemplate = React.lazy(() => import('./templates/MaroonProfessionalTemplate').then(m => ({ default: m.MaroonProfessionalTemplate })));
const CoralProfessionalTemplate = React.lazy(() => import('./templates/CoralProfessionalTemplate').then(m => ({ default: m.CoralProfessionalTemplate })));
const VioletProfessionalTemplate = React.lazy(() => import('./templates/VioletProfessionalTemplate').then(m => ({ default: m.VioletProfessionalTemplate })));
const UltraNeoBrutalismTemplate = React.lazy(() => import('./templates/UltraNeoBrutalismTemplate').then(m => ({ default: m.UltraNeoBrutalismTemplate })));
const QuantumGlassmorphismTemplate = React.lazy(() => import('./templates/QuantumGlassmorphismTemplate').then(m => ({ default: m.QuantumGlassmorphismTemplate })));
const CyberpunkAITemplate = React.lazy(() => import('./templates/CyberpunkAITemplate').then(m => ({ default: m.CyberpunkAITemplate })));
const HyperMinimalBentoTemplate = React.lazy(() => import('./templates/HyperMinimalBentoTemplate').then(m => ({ default: m.HyperMinimalBentoTemplate })));
const DarkMatterLuxuryTemplate = React.lazy(() => import('./templates/DarkMatterLuxuryTemplate').then(m => ({ default: m.DarkMatterLuxuryTemplate })));
const AuroraGradientTemplate = React.lazy(() => import('./templates/AuroraGradientTemplate').then(m => ({ default: m.AuroraGradientTemplate })));
const HolographicFutureTemplate = React.lazy(() => import('./templates/HolographicFutureTemplate').then(m => ({ default: m.HolographicFutureTemplate })));
const SupremeMotionTemplate = React.lazy(() => import('./templates/SupremeMotionTemplate').then(m => ({ default: m.SupremeMotionTemplate })));
const EliteMonochromeTemplate = React.lazy(() => import('./templates/EliteMonochromeTemplate').then(m => ({ default: m.EliteMonochromeTemplate })));
const TitanSAATemplate = React.lazy(() => import('./templates/TitanSAATemplate').then(m => ({ default: m.TitanSAATemplate })));
const NeonGridMatrixTemplate = React.lazy(() => import('./templates/NeonGridMatrixTemplate').then(m => ({ default: m.NeonGridMatrixTemplate })));
const ObsidianPremiumTemplate = React.lazy(() => import('./templates/ObsidianPremiumTemplate').then(m => ({ default: m.ObsidianPremiumTemplate })));
const LiquidMetalTemplate = React.lazy(() => import('./templates/LiquidMetalTemplate').then(m => ({ default: m.LiquidMetalTemplate })));
const PlasmaGlowTemplate = React.lazy(() => import('./templates/PlasmaGlowTemplate').then(m => ({ default: m.PlasmaGlowTemplate })));
const InfinityScrollTemplate = React.lazy(() => import('./templates/InfinityScrollTemplate').then(m => ({ default: m.InfinityScrollTemplate })));
const CosmicParallaxTemplate = React.lazy(() => import('./templates/CosmicParallaxTemplate').then(m => ({ default: m.CosmicParallaxTemplate })));
const VelvetShadowTemplate = React.lazy(() => import('./templates/VelvetShadowTemplate').then(m => ({ default: m.VelvetShadowTemplate })));
const FrostedNeonGlassTemplate = React.lazy(() => import('./templates/FrostedNeonGlassTemplate').then(m => ({ default: m.FrostedNeonGlassTemplate })));
const ApexDeveloperTemplate = React.lazy(() => import('./templates/ApexDeveloperTemplate').then(m => ({ default: m.ApexDeveloperTemplate })));
const GalaxyWarpTemplate = React.lazy(() => import('./templates/GalaxyWarpTemplate').then(m => ({ default: m.GalaxyWarpTemplate })));
const ExecutivePrimeTemplate = React.lazy(() => import('./templates/ExecutivePrimeTemplate').then(m => ({ default: m.ExecutivePrimeTemplate })));
const ObsidianEliteTemplate = React.lazy(() => import('./templates/ObsidianEliteTemplate').then(m => ({ default: m.ObsidianEliteTemplate })));
const ApexCorporateTemplate = React.lazy(() => import('./templates/ApexCorporateTemplate').then(m => ({ default: m.ApexCorporateTemplate })));
const TitaniumMinimalTemplate = React.lazy(() => import('./templates/TitaniumMinimalTemplate').then(m => ({ default: m.TitaniumMinimalTemplate })));
const MonarchProfessionalTemplate = React.lazy(() => import('./templates/MonarchProfessionalTemplate').then(m => ({ default: m.MonarchProfessionalTemplate })));
const QuantumCVTemplate = React.lazy(() => import('./templates/QuantumCVTemplate').then(m => ({ default: m.QuantumCVTemplate })));
const PrestigeBlackTemplate = React.lazy(() => import('./templates/PrestigeBlackTemplate').then(m => ({ default: m.PrestigeBlackTemplate })));
const RoyalGridTemplate = React.lazy(() => import('./templates/RoyalGridTemplate').then(m => ({ default: m.RoyalGridTemplate })));
const ZenithOnePageTemplate = React.lazy(() => import('./templates/ZenithOnePageTemplate').then(m => ({ default: m.ZenithOnePageTemplate })));
const AtlasExecutiveTemplate = React.lazy(() => import('./templates/AtlasExecutiveTemplate').then(m => ({ default: m.AtlasExecutiveTemplate })));
const PlatinumProfileTemplate = React.lazy(() => import('./templates/PlatinumProfileTemplate').then(m => ({ default: m.PlatinumProfileTemplate })));
const DarkMatterCVTemplate = React.lazy(() => import('./templates/DarkMatterCVTemplate').then(m => ({ default: m.DarkMatterCVTemplate })));
const NovaCareerTemplate = React.lazy(() => import('./templates/NovaCareerTemplate').then(m => ({ default: m.NovaCareerTemplate })));
const InfinityCleanTemplate = React.lazy(() => import('./templates/InfinityCleanTemplate').then(m => ({ default: m.InfinityCleanTemplate })));
const SummitProResumeTemplate = React.lazy(() => import('./templates/SummitProResumeTemplate').then(m => ({ default: m.SummitProResumeTemplate })));
const AuroraModernCVTemplate = React.lazy(() => import('./templates/AuroraModernCVTemplate').then(m => ({ default: m.AuroraModernCVTemplate })));
const EliteSidebarTemplate = React.lazy(() => import('./templates/EliteSidebarTemplate').then(m => ({ default: m.EliteSidebarTemplate })));
const SovereignClassicTemplate = React.lazy(() => import('./templates/SovereignClassicTemplate').then(m => ({ default: m.SovereignClassicTemplate })));
const VisionaryPortfolioTemplate = React.lazy(() => import('./templates/VisionaryPortfolioTemplate').then(m => ({ default: m.VisionaryPortfolioTemplate })));
const EmpireExecutiveTemplate = React.lazy(() => import('./templates/EmpireExecutiveTemplate').then(m => ({ default: m.EmpireExecutiveTemplate })));
import { cn } from '../../lib/utils';

interface ResumePreviewProps {
  data: ResumeData;
  isPrintMode?: boolean;
}

export const ResumePreview = ({ data, isPrintMode = false }: ResumePreviewProps) => {
  if (!data) return (
    <div className="w-full h-full flex items-center justify-center border-4 border-dashed border-black/20">
      <p className="text-xl font-display font-bold opacity-20 uppercase">No data to preview</p>
    </div>
  );

  const renderTemplate = () => {
    switch (data.template) {
      case 'modern':
        return <ModernTemplate data={data} />;
      case 'minimal':
        return <MinimalTemplate data={data} />;
      case 'sidebar':
        return <SidebarTemplate data={data} />;
      case 'compact':
        return <CompactTemplate data={data} />;
      case 'brutalism':
        return <BrutalismTemplate data={data} />;
      case 'neo-brutalism':
        return <NeoBrutalismTemplate data={data} />;
      case 'glassmorphism':
        return <GlassmorphismTemplate data={data} />;
      case 'gradient':
        return <GradientTemplate data={data} />;
      case 'retro':
        return <RetroTemplate data={data} />;
      case 'corporate':
        return <CorporateTemplate data={data} />;
      case 'creative':
        return <CreativeTemplate data={data} />;
      case 'minimalist':
        return <MinimalistTemplate data={data} />;
      case 'hacker':
        return <HackerTemplate data={data} />;
      case 'academic':
        return <AcademicTemplate data={data} />;
      case 'executive':
        return <ExecutiveTemplate data={data} />;
      case 'startup':
        return <StartupTemplate data={data} />;
      case 'print-friendly':
        return <PrintFriendlyTemplate data={data} />;
      case 'infographic':
        return <InfographicTemplate data={data} />;
      case 'timeline':
        return <TimelineTemplate data={data} />;
      case 'elegant':
        return <ElegantTemplate data={data} />;
      case 'neon':
        return <NeonTemplate data={data} />;
      case 'nordic':
        return <NordicTemplate data={data} />;
      case 'luxury':
        return <LuxuryTemplate data={data} />;
      case 'vibrant':
        return <VibrantTemplate data={data} />;
      case 'zen':
        return <ZenTemplate data={data} />;
      case 'bold':
        return <BoldTemplate data={data} />;
      case 'ethereal':
        return <EtherealTemplate data={data} />;
      case 'tech':
        return <TechTemplate data={data} />;
      case 'vogue':
        return <VogueTemplate data={data} />;
      case 'minimalist-pro':
        return <MinimalistProTemplate data={data} />;
      case 'executive-plus':
        return <ExecutivePlusTemplate data={data} />;
      case 'creative-modern':
        return <CreativeModernTemplate data={data} />;
      case 'elegant-serif':
        return <ElegantSerifTemplate data={data} />;
      case 'dark-professional':
        return <DarkProfessionalTemplate data={data} />;
      case 'clean-professional':
        return <CleanProfessionalTemplate data={data} />;
      case 'two-column-pro':
        return <TwoColumnProTemplate data={data} />;
      case 'header-focus':
        return <HeaderFocusTemplate data={data} />;
      case 'classic-professional':
        return <ClassicProfessionalTemplate data={data} />;
      case 'sleek-professional':
        return <SleekProfessionalTemplate data={data} />;
      case 'bold-modern':
        return <BoldModernTemplate data={data} />;
      case 'professional-dark':
        return <ProfessionalDarkTemplate data={data} />;
      case 'premium-executive':
        return <PremiumExecutiveTemplate data={data} />;
      case 'corporate-blue':
        return <CorporateBlueTemplate data={data} />;
      case 'modern-elegant':
        return <ModernElegantTemplate data={data} />;
      case 'simple-clean':
        return <SimpleCleanTemplate data={data} />;
      case 'professional-minimal':
        return <ProfessionalMinimalTemplate data={data} />;
      case 'lavender-professional':
        return <LavenderProfessionalTemplate data={data} />;
      case 'clean-corporate':
        return <CleanCorporateTemplate data={data} />;
      case 'sage-professional':
        return <SageProfessionalTemplate data={data} />;
      case 'plum-professional':
        return <PlumProfessionalTemplate data={data} />;
      case 'midnight-professional':
        return <MidnightProfessionalTemplate data={data} />;
      case 'gold-premium':
        return <GoldPremiumTemplate data={data} />;
      case 'teal-professional':
        return <TealProfessionalTemplate data={data} />;
      case 'fresh-green':
        return <FreshGreenTemplate data={data} />;
      case 'steel-blue':
        return <SteelBlueTemplate data={data} />;
      case 'ocean-blue':
        return <OceanBlueTemplate data={data} />;
      case 'maroon-professional':
        return <MaroonProfessionalTemplate data={data} />;
      case 'coral-professional':
        return <CoralProfessionalTemplate data={data} />;
      case 'violet-professional':
        return <VioletProfessionalTemplate data={data} />;
      case 'ultra-neo-brutalism':
        return <UltraNeoBrutalismTemplate data={data} />;
      case 'quantum-glassmorphism':
        return <QuantumGlassmorphismTemplate data={data} />;
      case 'cyberpunk-ai':
        return <CyberpunkAITemplate data={data} />;
      case 'hyper-minimal-bento':
        return <HyperMinimalBentoTemplate data={data} />;
      case 'dark-matter-luxury':
        return <DarkMatterLuxuryTemplate data={data} />;
      case 'aurora-gradient':
        return <AuroraGradientTemplate data={data} />;
      case 'holographic-future':
        return <HolographicFutureTemplate data={data} />;
      case 'supreme-motion':
        return <SupremeMotionTemplate data={data} />;
      case 'elite-monochrome':
        return <EliteMonochromeTemplate data={data} />;
      case 'titan-saa':
        return <TitanSAATemplate data={data} />;
      case 'neon-grid-matrix':
        return <NeonGridMatrixTemplate data={data} />;
      case 'obsidian-premium':
        return <ObsidianPremiumTemplate data={data} />;
      case 'liquid-metal':
        return <LiquidMetalTemplate data={data} />;
      case 'plasma-glow':
        return <PlasmaGlowTemplate data={data} />;
      case 'infinity-scroll':
        return <InfinityScrollTemplate data={data} />;
      case 'cosmic-parallax':
        return <CosmicParallaxTemplate data={data} />;
      case 'velvet-shadow':
        return <VelvetShadowTemplate data={data} />;
      case 'frosted-neon-glass':
        return <FrostedNeonGlassTemplate data={data} />;
      case 'apex-developer':
        return <ApexDeveloperTemplate data={data} />;
      case 'galaxy-warp':
        return <GalaxyWarpTemplate data={data} />;
      case 'executive-prime':
        return <ExecutivePrimeTemplate data={data} />;
      case 'obsidian-elite':
        return <ObsidianEliteTemplate data={data} />;
      case 'apex-corporate':
        return <ApexCorporateTemplate data={data} />;
      case 'titanium-minimal':
        return <TitaniumMinimalTemplate data={data} />;
      case 'monarch-professional':
        return <MonarchProfessionalTemplate data={data} />;
      case 'quantum-cv':
        return <QuantumCVTemplate data={data} />;
      case 'prestige-black':
        return <PrestigeBlackTemplate data={data} />;
      case 'royal-grid':
        return <RoyalGridTemplate data={data} />;
      case 'zenith-one-page':
        return <ZenithOnePageTemplate data={data} />;
      case 'atlas-executive':
        return <AtlasExecutiveTemplate data={data} />;
      case 'platinum-profile':
        return <PlatinumProfileTemplate data={data} />;
      case 'dark-matter-cv':
        return <DarkMatterCVTemplate data={data} />;
      case 'nova-career':
        return <NovaCareerTemplate data={data} />;
      case 'infinity-clean':
        return <InfinityCleanTemplate data={data} />;
      case 'summit-pro-resume':
        return <SummitProResumeTemplate data={data} />;
      case 'aurora-modern-cv':
        return <AuroraModernCVTemplate data={data} />;
      case 'elite-sidebar':
        return <EliteSidebarTemplate data={data} />;
      case 'sovereign-classic':
        return <SovereignClassicTemplate data={data} />;
      case 'visionary-portfolio':
        return <VisionaryPortfolioTemplate data={data} />;
      case 'empire-executive':
        return <EmpireExecutiveTemplate data={data} />;
      default:
        return <ModernTemplate data={data} />;
    }
  };

  return (
    <div className={cn(
      "w-full h-full bg-white flex justify-center",
      isPrintMode ? "p-0" : ""
    )}>
      <div className={cn(
        "w-full max-w-[800px] origin-top transform transition-transform",
        isPrintMode
          ? "max-w-none shadow-none scale-100"
          : "shadow-2xl scale-[1] lg:scale-[0.9] xl:scale-[1]"
      )}>
        <Suspense fallback={
          <div className="w-full h-full min-h-[800px] flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
          </div>
        }>
          {renderTemplate()}
        </Suspense>
      </div>
    </div>
  );
};
