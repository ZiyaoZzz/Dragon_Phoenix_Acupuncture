import React from 'react';
import { useTranslation } from 'react-i18next';
import { Header } from '../common/header';
import { Footer } from '../common/footer';
import reviewImg from '../assets/google_review.jpg';
import { usePageSeo } from '../common/seo/usePageSeo';
import { CLINIC } from '../common/clinic';
import { doctors, doctorPortraitObjectStyle, useDoctorText } from '../common/doctorCard/doctors';
import { useJsonLd } from '../common/seo/useJsonLd';
import { ConsultationCta } from '../common/consultationCta';

export const ContactPage: React.FC = () => {
  const pageUrl = usePageSeo('contact', '/contact');
  const { t } = useTranslation('contact');
  const doctorText = useDoctorText();

  useJsonLd('contactPage', {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: t('title'),
    url: pageUrl,
    // The clinic's full details (address, phone, hours) are the sitewide JSON-LD in index.html.
    about: { '@id': CLINIC.id },
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-brand-surface">
        <section className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-center text-gray-800 mb-8 sm:mb-12 md:mb-16 lg:mb-24">{t('title')}</h1>

          <ConsultationCta className="mb-8 sm:mb-12 md:mb-16" />

          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 md:p-10 lg:p-14 mb-8 sm:mb-12 md:mb-16 lg:mb-24">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 mb-4 md:mb-6">{t('sendMessage')}</h2>
            {/* Posts to Formspree, which emails the message to the clinic. (It used to open a mailto:
                link, which does nothing on a computer without a mail app set up.) */}
            <form action={CLINIC.formEndpoint} method="POST" className="grid grid-cols-1 gap-4 sm:gap-6 w-full">
              <input type="hidden" name="_subject" value="Website message (contact page)" />
              <div>
                <label htmlFor="contact-email" className="block text-sm sm:text-base font-medium text-gray-800 mb-2">{t('form.email')}:</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-brand-primary transition"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm sm:text-base font-medium text-gray-800 mb-2">{t('form.subject')}:</label>
                <input
                  id="subject"
                  name="subject"
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-brand-primary transition"
                />
              </div>
              <div>
                <label htmlFor="body" className="block text-sm sm:text-base font-medium text-gray-800 mb-2">{t('form.message')}:</label>
                <textarea
                  id="body"
                  name="message"
                  rows={6}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-brand-primary transition"
                />
              </div>
              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-brand-primary text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-full shadow-sm hover:bg-clinic-green-dark transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-2 focus-visible:ring-offset-white font-medium"
                >
                  {t('form.send')}
                </button>
              </div>
            </form>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-10 gap-6 sm:gap-8 md:gap-10 mb-8 sm:mb-12 md:mb-16 lg:mb-24">
            <div className="p-0 md:col-span-7 order-2 md:order-1">
              <div className="aspect-video w-full rounded-xl overflow-hidden">
                <iframe
                  title="Google Map"
                  className="w-full h-full"
                  src={CLINIC.mapEmbedUrl}
                  loading="lazy"
                  allowFullScreen
                  aria-hidden="false"
                />
              </div>
              <a
                href={CLINIC.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-brand-primary hover:text-brand-accent underline underline-offset-2 text-sm sm:text-base"
              >
                {t('info.viewMap')}
              </a>
            </div>

            <div className="p-0 md:col-span-3 order-1 md:order-2">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 mb-4 md:mb-6">{t('info.title')}</h2>
              <div className="space-y-3 sm:space-y-4 text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
                <div>
                  <h3 className="font-semibold text-lg text-gray-900">{t('info.addressLabel')}</h3>
                  <p>{CLINIC.address.full}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900">{t('info.phoneLabel')}</h3>
                  <p><a href={CLINIC.phone.href} className="hover:text-brand-primary">{CLINIC.phone.display}</a></p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900">{t('info.faxLabel')}</h3>
                  <p>{CLINIC.fax.display}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900">{t('info.emailLabel')}</h3>
                  <p><a href={`mailto:${CLINIC.email}`} className="hover:text-brand-primary">{CLINIC.email}</a></p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900">{t('info.hoursLabel')}</h3>
                  <p>{t('info.hoursWeek')}</p>
                  <p>{t('info.hoursSun')}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full min-h-screen py-8 sm:py-12 md:py-16 lg:py-20">
          <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-10 gap-6 sm:gap-8 md:gap-12 items-center">
              <div className="md:col-span-7 order-2 md:order-1">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-gray-800 mb-4 md:mb-6">{t('review.title')}</h2>
                <p className="text-gray-700 text-sm sm:text-base md:text-lg mb-3 md:mb-4 leading-relaxed">{t('review.p1')}</p>
                <p className="text-gray-700 text-sm sm:text-base md:text-lg mb-6 md:mb-8 leading-relaxed">{t('review.p2')}</p>
                <a 
                  href={CLINIC.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-brand-primary text-white px-5 sm:px-6 py-2.5 sm:py-3 text-base sm:text-lg rounded-full shadow-sm hover:bg-clinic-green-dark transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-2 font-medium"
                >
                  {t('review.button')}
                </a>

                <div className="mt-6 md:mt-8 space-y-4 md:space-y-6">
                  {doctors.map((doctor) => (
                    <div key={doctor.id} className="flex items-center gap-4 sm:gap-6">
                      <img src={doctor.img} alt={doctorText(doctor.id).name} className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg object-cover flex-shrink-0" style={doctorPortraitObjectStyle(doctor)} loading="lazy" />
                      <div>
                        <h3 className="font-semibold text-base sm:text-lg text-gray-900">{doctorText(doctor.id).name}</h3>
                        <p className="text-gray-600 text-sm sm:text-base"><a href={CLINIC.phone.href} className="hover:text-brand-primary">{t('practitioners.phone')}</a></p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-center md:col-span-3 order-1 md:order-2">
                <img src={reviewImg} alt="Google Review" className="max-w-full h-auto rounded-xl" loading="lazy" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
