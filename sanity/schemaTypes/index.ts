import { certificate } from "./documents/certificate";
import { education } from "./documents/education";
import { experience } from "./documents/experience";
import { profile } from "./documents/profile";
import { project } from "./documents/project";
import { siteSettings } from "./documents/siteSettings";
import { socialLink } from "./documents/socialLink";
import { technology } from "./documents/technology";
import { aiMlProjectDetails } from "./objects/aiMlProjectDetails";
import { projectMetric } from "./objects/projectMetric";

export const schemaTypes = [
  siteSettings,
  profile,
  socialLink,
  project,
  technology,
  certificate,
  education,
  experience,
  aiMlProjectDetails,
  projectMetric,
];

export const singletonTypes = ["siteSettings", "profile"] as const;
