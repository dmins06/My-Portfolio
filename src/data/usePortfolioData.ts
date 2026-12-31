import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/translations';
import {
  CERTIFICATES,
  COMPETITIONS,
  EDUCATION_ENTRY,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
  TIMELINE_ENTRIES,
} from './portfolioData';
import {
  CERTIFICATES_VI,
  COMPETITIONS_VI,
  EDUCATION_ENTRY_VI,
  PERSONAL_INFO_VI,
  PROJECTS_VI,
  SKILL_CATEGORIES_VI,
  TIMELINE_ENTRIES_VI,
} from './portfolioDataVi';

export function usePortfolioData() {
  const { locale, setLocale, toggleLocale } = useLanguage();
  const isVi = locale === 'vi';

  return {
    locale,
    setLocale,
    toggleLocale,
    t: UI_TEXT[locale],
    personalInfo: isVi ? PERSONAL_INFO_VI : PERSONAL_INFO,
    projects: isVi ? PROJECTS_VI : PROJECTS,
    skillCategories: isVi ? SKILL_CATEGORIES_VI : SKILL_CATEGORIES,
    educationEntry: isVi ? EDUCATION_ENTRY_VI : EDUCATION_ENTRY,
    timelineEntries: isVi ? TIMELINE_ENTRIES_VI : TIMELINE_ENTRIES,
    certificates: isVi ? CERTIFICATES_VI : CERTIFICATES,
    competitions: isVi ? COMPETITIONS_VI : COMPETITIONS,
  };
}
