import { defineQuery } from "next-sanity";

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings"][0]{
    siteName,
    developerName,
    roleTitle,
    tagline,
    defaultSeoTitle,
    seoDescription,
    openGraphImage,
    sections
  }
`);

export const PROFILE_QUERY = defineQuery(`
  *[_type == "profile"][0]{
    shortBio,
    email,
    location,
    resume,
    portrait,
    contactSummary
  }
`);

export const SOCIAL_LINKS_QUERY = defineQuery(`
  *[_type == "socialLink" && visible == true] | order(displayOrder asc){
    _id,
    platform,
    label,
    url,
    iconKey,
    displayOrder
  }
`);

export const PROJECTS_QUERY = defineQuery(`
  *[_type == "project" && visible == true && defined(slug.current)] | order(displayOrder asc){
    _id,
    title,
    slug,
    displayOrder,
    category,
    shortSummary,
    technologies[]->{_id, name, category},
    thumbnail{asset, "altText": altText},
    featured,
    projectDate,
    githubUrl,
    liveUrl
  }
`);

export const PROJECT_BY_SLUG_QUERY = defineQuery(`
  *[_type == "project" && visible == true && slug.current == $slug][0]{
    _id,
    title,
    slug,
    category,
    shortSummary,
    description,
    technologies[]->{_id, name, category, shortDescription, icon},
    thumbnail{asset, "altText": altText},
    gallery[]{asset, "altText": altText, caption},
    video,
    githubUrl,
    liveUrl,
    projectDate
  }
`);

export const TECHNOLOGIES_QUERY = defineQuery(`
  *[_type == "technology" && visible == true] | order(displayOrder asc){
    _id,
    name,
    category,
    icon,
    shortDescription,
    displayOrder
  }
`);

export const CERTIFICATES_QUERY = defineQuery(`
  *[_type == "certificate" && visible == true] | order(displayOrder asc){
    _id,
    title,
    issuer,
    issueDate,
    image{asset, "altText": altText},
    credentialUrl,
    credentialId,
    displayOrder
  }
`);

export const EDUCATION_QUERY = defineQuery(`
  *[_type == "education" && visible == true] | order(displayOrder asc){
    _id,
    degreeCourse,
    institution,
    startYear,
    endYear,
    location,
    grade,
    description,
    displayOrder
  }
`);

export const EXPERIENCE_QUERY = defineQuery(`
  *[_type == "experience" && visible == true] | order(displayOrder asc){
    _id,
    employer,
    roleTitle,
    startDate,
    endDate,
    currentRole,
    location,
    description,
    technologies[]->{_id, name, category},
    displayOrder
  }
`);
