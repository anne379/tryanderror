import {
    HiCalculator, HiBookOpen, HiBeaker, HiGlobeAlt, HiBriefcase,
    HiClock, HiLightningBolt, HiOfficeBuilding, HiStar, HiAcademicCap
} from 'react-icons/hi';
import { GiDna2, GiChemicalDrop } from 'react-icons/gi';

export const SUBJECT_ICONS = {
    'Mathematics': HiCalculator,
    'English Language': HiBookOpen,
    'Integrated Science': HiBeaker,
    'Social Studies': HiGlobeAlt,
    'Business Management': HiBriefcase,
    'History': HiClock,
    'Biology': GiDna2,
    'Physics': HiLightningBolt,
    'Chemistry': GiChemicalDrop,
    'Government': HiOfficeBuilding,
    'CRS': HiStar,
    'Elective Mathematics': HiCalculator
};

export const getSubjectIcon = (subjectName) => {
    return SUBJECT_ICONS[subjectName] || HiBookOpen;
};

export const getSubjectColor = (subjectName) => {
    const colors = {
        'Mathematics': 'mathematics',
        'English Language': 'english',
        'Integrated Science': 'science',
        'Social Studies': 'social',
        'Business Management': 'business',
        'History': 'history',
        'Biology': 'biology',
        'Physics': 'physics',
        'Chemistry': 'chemistry',
        'Government': 'government',
        'CRS': 'government',
        'Elective Mathematics': 'mathematics'
    };
    return colors[subjectName] || 'default';
};
