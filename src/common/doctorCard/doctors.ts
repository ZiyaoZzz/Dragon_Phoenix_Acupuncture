import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import xiuFengSearcyImg from '../../assets/Xiu_Feng_Searcy.jpg';
import weiZhouImg from '../../assets/Physician_Wei_Zhou.jpeg';

// The single source of truth for the physicians. This file holds only what doesn't change with
// language (order, photo, photo crop); every piece of text about a doctor (name, title, office
// days, bio, education, experience, ...) lives in translations/doctors.<lang>.json, keyed by id.
// The home page cards, the physicians page, the contact page and the gallery all read from here.

export interface Doctor {
  id: 'dr-xiu' | 'dr-zhou';
  img: string;
  /** CSS object-position for cropping the portrait, when the default (center) cuts off the face. */
  imageObjectPosition?: string;
}

export const doctors: Doctor[] = [
  { id: 'dr-xiu', img: xiuFengSearcyImg },
  { id: 'dr-zhou', img: weiZhouImg, imageObjectPosition: 'center 38%' },
];

export interface DoctorText {
  name: string;
  title: string;
  /** Office days, shown on the home page card. */
  workingDays: string;
  /** Short bio for the home page card. */
  cardDescription: string;
  license?: string;
  description?: string;
  summary?: string;
  credentials?: string[];
  specialties?: string[];
  specialtiesDescription?: string;
  education?: { title: string; details?: string[] }[];
  experiences?: { period?: string; role: string; organization?: string }[];
  continuingEducation?: string[];
  memberships?: string[];
}

/** Returns a lookup for a doctor's text in the current language. */
export function useDoctorText(): (id: Doctor['id']) => DoctorText {
  const { t } = useTranslation('doctors');
  return useCallback((id) => t(id, { returnObjects: true }) as DoctorText, [t]);
}

export function doctorPortraitObjectStyle(doctor: Doctor): { objectPosition: string } | undefined {
  return doctor.imageObjectPosition ? { objectPosition: doctor.imageObjectPosition } : undefined;
}
