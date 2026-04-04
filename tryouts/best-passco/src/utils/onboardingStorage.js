const ONBOARDING_STORAGE_KEY = 'lumiOnboardingProfiles';

const normalizeEmail = (email) => (email || '').trim().toLowerCase();

const readAllOnboardingProfiles = () => {
  try {
    const rawValue = localStorage.getItem(ONBOARDING_STORAGE_KEY);
    if (!rawValue) {
      return {};
    }

    const parsedValue = JSON.parse(rawValue);
    return parsedValue && typeof parsedValue === 'object' ? parsedValue : {};
  } catch (error) {
    console.error('Failed to read onboarding profiles:', error);
    return {};
  }
};

const writeAllOnboardingProfiles = (profiles) => {
  localStorage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify(profiles));
};

export const getOnboardingForUser = (email) => {
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail) {
    return null;
  }

  const profiles = readAllOnboardingProfiles();
  return profiles[normalizedEmail] || null;
};

export const saveOnboardingForUser = (email, onboardingData) => {
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail) {
    return null;
  }

  const profiles = readAllOnboardingProfiles();
  const nextProfile = {
    goals: Array.isArray(onboardingData?.goals) ? onboardingData.goals : [],
    courses: Array.isArray(onboardingData?.courses) ? onboardingData.courses : [],
    updatedAt: new Date().toISOString(),
  };

  profiles[normalizedEmail] = nextProfile;
  writeAllOnboardingProfiles(profiles);
  return nextProfile;
};

export const hasCompletedOnboarding = (email) => {
  const onboardingData = getOnboardingForUser(email);
  return Boolean(onboardingData?.goals?.length && onboardingData?.courses?.length);
};
