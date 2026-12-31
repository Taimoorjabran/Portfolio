import React from 'react';
import ContactForm from './ContactForm';
import Backdrop from '@/components/ui/Backdrop';
import SectionHeading from '@/components/site/SectionHeading';

const ContactSection: React.FC = () => (
  <section id="contact" className="py-20 relative isolate overflow-hidden">
      <Backdrop variant="aurora" />
    <div className="container mx-auto px-6">
      <SectionHeading eyebrow="Contact" title="Let’s build" accent="something useful" subtitle="Tell me about your product or idea. I usually reply within one business day." />
      <ContactForm />
    </div>
  </section>
);

export default ContactSection;
