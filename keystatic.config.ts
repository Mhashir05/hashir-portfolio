import { collection, config, fields, singleton } from "@keystatic/core";

const useGitHub =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github";

const text = (label: string, max: number, options: { multiline?: boolean; description?: string } = {}) =>
  fields.text({
    label,
    multiline: options.multiline,
    description: options.description,
    validation: { isRequired: true, length: { min: 1, max } },
  });

const optionalText = (label: string, max: number, description?: string) =>
  fields.text({ label, description, validation: { length: { max } } });

const textList = (label: string, itemLabel: string, max: number, count: { min: number; max: number }, description?: string) =>
  fields.array(text(itemLabel, max), {
    label,
    description,
    itemLabel: (props) => props.value || itemLabel,
    validation: { length: count },
  });

const order = fields.integer({
  label: "Order",
  description: "Lower numbers are shown first.",
  defaultValue: 1,
  validation: { isRequired: true, min: 0, max: 999 },
});

const timelineSchema = (titleLabel: string, placeLabel: string, dateDescription: string) => ({
  title: fields.slug({
    name: { label: titleLabel, validation: { isRequired: true, length: { min: 1, max: 60 } } },
  }),
  place: text(placeLabel, 60),
  location: optionalText("Location or work mode", 30, "For example Karachi, Remote or Hybrid."),
  startDate: fields.date({ label: "Start date", description: dateDescription, validation: { isRequired: true } }),
  endDate: fields.date({ label: "End date", description: "Leave empty if it is still ongoing (shown as Present)." }),
  highlights: textList("Highlights", "Highlight", 140, { min: 0, max: 6 }, "Short bullet points. Can be empty."),
  order,
});

export default config({
  storage: useGitHub ? { kind: "github", repo: "Mhashir05/hashir-portfolio" } : { kind: "local" },
  ui: {
    brand: { name: "Hashir Portfolio" },
    navigation: {
      Home: ["profile", "hero", "about", "skills", "cv"],
      Work: ["projects", "services"],
      Career: ["experience", "education", "certificates"],
    },
  },
  singletons: {
    profile: singleton({
      label: "Profile",
      path: "content/profile",
      format: { data: "yaml" },
      schema: {
        firstName: text("First name", 30),
        lastName: text("Last name", 30),
        wordmark: text("Wordmark (navbar logo)", 20),
        title: text("Professional title", 60, { description: "Used in the browser tab title and search results." }),
        location: text("Location", 60),
        phone: fields.text({
          label: "Phone",
          description: "Shown in the contact section with a call link. International format, for example +92 320 1234567.",
          validation: {
            isRequired: true,
            length: { min: 7, max: 24 },
            pattern: { regex: /^\+[0-9][0-9 ]{6,22}$/, message: "Start with + and use only digits and spaces." },
          },
        }),
        email: fields.text({
          label: "Email",
          validation: {
            isRequired: true,
            length: { min: 3, max: 254 },
            pattern: { regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address." },
          },
        }),
        linkedin: fields.url({ label: "LinkedIn URL", validation: { isRequired: true } }),
        github: fields.url({ label: "GitHub URL", validation: { isRequired: true } }),
      },
    }),
    hero: singleton({
      label: "Hero",
      path: "content/hero",
      format: { data: "yaml" },
      schema: {
        roles: textList("Roles", "Role", 24, { min: 1, max: 4 }, "Shown above the headline, separated by a slash."),
        headline: textList("Headline lines", "Line", 32, { min: 1, max: 4 }, "Each item is one line of the big headline."),
        description: text("Description", 220, { multiline: true }),
        status: text("Navbar status", 32, { description: "For example Open to work." }),
        commitMessages: textList("Commit log messages", "Message", 48, { min: 1, max: 8 }, "Typed one by one in the commit log card."),
      },
    }),
    about: singleton({
      label: "About",
      path: "content/about",
      format: { data: "yaml" },
      schema: {
        title: text("Section title", 60),
        paragraphs: textList("Bio paragraphs", "Paragraph", 600, { min: 1, max: 4 }),
        focusAreas: fields.array(
          fields.object({
            title: text("Title", 30),
            detail: text("Detail", 60),
          }),
          {
            label: "Focus areas",
            itemLabel: (props) => props.fields.title.value || "Focus area",
            validation: { length: { min: 1, max: 6 } },
          },
        ),
        languages: fields.array(
          fields.object({
            name: text("Language", 30),
            level: text("Level", 20, { description: "For example Native, Fluent or A1." }),
          }),
          {
            label: "Languages",
            itemLabel: (props) =>
              props.fields.name.value ? `${props.fields.name.value} (${props.fields.level.value})` : "Language",
            validation: { length: { min: 0, max: 6 } },
          },
        ),
      },
    }),
    skills: singleton({
      label: "Skills",
      path: "content/skills",
      format: { data: "yaml" },
      schema: {
        groups: fields.array(
          fields.object({
            title: text("Group name", 30),
            skills: textList("Chips", "Skill", 40, { min: 1, max: 20 }),
          }),
          {
            label: "Skill groups",
            itemLabel: (props) => props.fields.title.value || "Skill group",
            validation: { length: { min: 1, max: 12 } },
          },
        ),
      },
    }),
    cv: singleton({
      label: "CV",
      path: "content/cv",
      format: { data: "yaml" },
      schema: {
        resume: fields.file({
          label: "Resume PDF",
          description: "Upload a PDF. It is published at /resume.pdf.",
          directory: "public",
          publicPath: "/",
          validation: { isRequired: true },
        }),
        downloadName: fields.text({
          label: "Download file name",
          description: "The name the PDF gets when a visitor downloads it.",
          validation: {
            isRequired: true,
            length: { min: 5, max: 60 },
            pattern: { regex: /^[A-Za-z0-9_.-]+\.pdf$/, message: "Letters, numbers, _ . - only, ending in .pdf." },
          },
        }),
        training: fields.array(
          fields.object({
            title: text("Course", 60),
            provider: text("Provider", 60),
            detail: optionalText("Detail", 160, "Optional one-line description."),
          }),
          {
            label: "Training",
            description: "Shown under Education in the CV section.",
            itemLabel: (props) => props.fields.title.value || "Training",
            validation: { length: { min: 0, max: 8 } },
          },
        ),
      },
    }),
  },
  collections: {
    projects: collection({
      label: "Projects",
      slugField: "title",
      path: "content/projects/*",
      format: { data: "yaml" },
      columns: ["title", "order"],
      schema: {
        title: fields.slug({
          name: { label: "Title", validation: { isRequired: true, length: { min: 1, max: 40 } } },
          slug: { label: "Slug", description: "Used in the screenshot path. Lowercase words with dashes." },
        }),
        label: text("Label", 32, { description: "Small line above the title, for example E-commerce platform." }),
        year: optionalText("Year", 20, "For example 2026 or 2025 – 2026."),
        role: optionalText("My role", 60, "Optional. Use it for team projects, for example SQA, research and documentation."),
        summary: text("Summary", 280, { multiline: true }),
        highlights: textList("Highlights", "Highlight", 320, { min: 0, max: 6 }, "Bullet points shown under the summary."),
        categories: fields.multiselect({
          label: "Categories",
          description: "Filters this project appears under. All always includes every project.",
          options: [
            { label: "Web", value: "Web" },
            { label: "Cloud/DevOps", value: "Cloud/DevOps" },
            { label: "AI", value: "AI" },
          ],
        }),
        stack: textList("Stack", "Technology", 32, { min: 1, max: 14 }),
        screenshot: fields.image({
          label: "Screenshot",
          description: "Shown on the laptop screen. Landscape WebP or PNG, about 1600 x 1000.",
          directory: "public/projects",
          publicPath: "/projects/",
        }),
        liveUrl: fields.url({ label: "Live URL" }),
        githubUrl: fields.url({ label: "GitHub URL", description: "Only for public repositories." }),
        privateRepo: fields.checkbox({
          label: "Private repository",
          description: "Shows a Private repository note instead of a GitHub button.",
        }),
        status: optionalText("Status", 30, "Optional badge, for example In development."),
        featured: fields.checkbox({ label: "Featured", description: "Marks the main project." }),
        order,
      },
    }),
    services: collection({
      label: "Services",
      slugField: "title",
      path: "content/services/*",
      format: { data: "yaml" },
      columns: ["title", "order"],
      schema: {
        title: fields.slug({
          name: { label: "Title", validation: { isRequired: true, length: { min: 1, max: 60 } } },
        }),
        description: text("Description", 240, { multiline: true }),
        tags: textList("Tags", "Tag", 30, { min: 0, max: 8 }),
        order,
      },
    }),
    experience: collection({
      label: "Experience",
      slugField: "title",
      path: "content/experience/*",
      format: { data: "yaml" },
      columns: ["title", "order"],
      schema: timelineSchema("Role", "Company", "Shown as month and year."),
    }),
    education: collection({
      label: "Education",
      slugField: "title",
      path: "content/education/*",
      format: { data: "yaml" },
      columns: ["title", "order"],
      schema: timelineSchema("Degree or programme", "Institution", "Only the year is shown."),
    }),
    certificates: collection({
      label: "Certificates",
      slugField: "title",
      path: "content/certificates/*",
      format: { data: "yaml" },
      columns: ["title", "order"],
      schema: {
        title: fields.slug({
          name: { label: "Title", validation: { isRequired: true, length: { min: 1, max: 60 } } },
        }),
        issuer: text("Issuer", 60),
        date: fields.date({ label: "Date", description: "Issue or completion date." }),
        certificate: fields.file({
          label: "Certificate PDF",
          directory: "public/certificates",
          publicPath: "/certificates/",
          validation: { isRequired: true },
        }),
        preview: fields.image({
          label: "Preview image",
          description: "Image of the first page, landscape, about 1080 x 768 (WebP).",
          directory: "public/certificates",
          publicPath: "/certificates/",
          validation: { isRequired: true },
        }),
        order,
      },
    }),
  },
});
