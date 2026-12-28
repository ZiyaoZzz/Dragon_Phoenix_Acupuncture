import React from 'react';
import { useTranslation } from 'react-i18next';
import { Header } from '../common/header';
import { Footer } from '../common/footer';
import { PhysicianDetailCard } from '../common/physicianDetailCard';
import { Sidebar } from '../common/sidebar';
import { doctors, useDoctorText, type Doctor } from '../common/doctorCard/doctors';
import { usePageSeo } from '../common/seo/usePageSeo';
import { CLINIC } from '../common/clinic';
import { useJsonLd } from '../common/seo/useJsonLd';
import { ConsultationCta } from '../common/consultationCta';

export const PhysiciansPage: React.FC = () => {
  const pageUrl = usePageSeo('physicians', '/physicians');
  const { t } = useTranslation('doctorCard');
  const doctorText = useDoctorText();
  useJsonLd('physicians', {
    '@context': 'https://schema.org',
    '@graph': doctors.map((doctor) => {
      const text = doctorText(doctor.id);
      return {
        '@type': 'Physician',
        name: text.name,
        jobTitle: text.title,
        description: text.description ?? text.summary,
        image: `${CLINIC.siteUrl}${doctor.img}`,
        url: `${pageUrl}#${doctor.id}`,
        worksFor: { '@id': CLINIC.id },
        ...(text.memberships
          ? { memberOf: text.memberships.map((m) => ({ '@type': 'Organization', name: m })) }
          : {}),
      };
    }),
  });
  const sidebarItems = doctors.map((doctor) => ({ ...doctor, name: doctorText(doctor.id).name }));
  const [selectedId, setSelectedId] = React.useState<Doctor['id']>(doctors[0].id);
  const selectedItem = sidebarItems.find((item) => item.id === selectedId) ?? sidebarItems[0];

  React.useEffect(() => {
    const hash = window.location.hash;
    if (hash === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (hash) {
      const doctorId = hash.substring(1);
      const element = document.getElementById(`doctor-${doctorId}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const doctor = doctors.find(d => d.id === doctorId);
        if (doctor) {
          setSelectedId(doctor.id);
        }
      }
    }
  }, []);

  const handleDoctorSelect = (doctor: Doctor) => {
    setSelectedId(doctor.id);
    const element = document.getElementById(`doctor-${doctor.id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-brand-light/20">
      <Header />

      <div className="container mx-auto px-4 sm:px-6 md:px-4 py-4 sm:py-6 md:py-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-6 sm:mb-8 text-center">{t('pageHeading')}</h1>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-8">
              <Sidebar
                items={sidebarItems}
                selectedItem={selectedItem}
                onItemSelect={handleDoctorSelect}
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="space-y-6 sm:space-y-8">
              {doctors.map((doctor) => (
                <div key={doctor.id} id={`doctor-${doctor.id}`}>
                  <PhysicianDetailCard doctor={doctor} />
                </div>
              ))}
              <ConsultationCta />
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};
