import { useEffect, useState } from 'react';
import { BottomCtaSection } from './components/BottomCtaSection';
import { EnquiryModal, EnquirySelection } from './components/EnquiryModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PlansSection } from './components/PlansSection';
import { ProgramModal } from './components/ProgramModal';
import { ProgramsSection } from './components/ProgramsSection';
import { TimingsLocationSection } from './components/TimingsLocationSection';
import { buildWhatsAppUrl, MembershipPlan, TrainingProgram } from './data/gymData';

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState<TrainingProgram | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySelection, setEnquirySelection] = useState<EnquirySelection>('trial');
  const [enquiryFocus, setEnquiryFocus] = useState<string>('Strength');

  useEffect(() => {
    const hasOpenModal = Boolean(selectedProgram) || enquiryOpen;
    document.body.style.overflow = hasOpenModal ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProgram, enquiryOpen]);

  function openTrialModal(focusZone = 'Strength') {
    setSelectedProgram(null);
    setEnquirySelection('trial');
    setEnquiryFocus(focusZone);
    setEnquiryOpen(true);
  }

  function openPlanModal(plan: MembershipPlan) {
    setSelectedProgram(null);
    setEnquirySelection(plan.id);
    setEnquiryFocus('Strength');
    setEnquiryOpen(true);
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <Header onStartTraining={() => openTrialModal('Strength')} />

      <main id="top" className="flex-1">
        <HeroSection onBookTrial={() => openTrialModal('Strength')} />
        <ProgramsSection onSelectProgram={(program) => setSelectedProgram(program)} />
        <PlansSection onSelectPlan={openPlanModal} />
        <TimingsLocationSection onEnquireWalkIn={() => openTrialModal('Strength')} />
        <BottomCtaSection onBookTrial={() => openTrialModal('Strength')} />
      </main>

      <Footer />

      {/* Floating WhatsApp Quick-Enquiry Button */}
      <a
        href={buildWhatsAppUrl(
          "Hi The Black House, I have an enquiry about membership plans."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center justify-center gap-gutter-sm bg-whatsapp text-on-whatsapp w-12 h-12 sm:w-auto sm:h-auto sm:px-gutter-lg sm:py-3 rounded-full font-headline text-label-lg uppercase tracking-wider shadow-lg hover:opacity-95 transition-opacity duration-state-change ease-state-change"
      >
        <span className="material-symbols-outlined text-xl" aria-hidden="true">
          chat
        </span>
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp Enquiry</span>
      </a>

      {/* Interactive Zone Breakdown Modal */}
      <ProgramModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onBookZoneTrial={(zoneTitle) => openTrialModal(zoneTitle)}
      />

      {/* Interactive Trial & Membership Enquiry Modal */}
      <EnquiryModal
        isOpen={enquiryOpen}
        initialSelection={enquirySelection}
        initialFocus={enquiryFocus}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}
