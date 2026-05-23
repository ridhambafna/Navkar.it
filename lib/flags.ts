export interface FeatureFlags {
  portfolio: boolean;
  testimonials: boolean;
  pricing: boolean;
}

export const DEFAULT_FLAGS: FeatureFlags = {
  portfolio: false,
  testimonials: false,
  pricing: false,
};

export const FLAGS_KEY = "navkar_flags_v1";
