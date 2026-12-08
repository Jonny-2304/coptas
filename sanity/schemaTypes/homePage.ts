import { defineArrayMember, defineField, defineType } from "sanity";

export const homePage = defineType({
  name: "homePage",
  title: "Home Page",
  type: "document",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "standFor", title: "What We Stand For" },
    { name: "whatWeDo", title: "What We Do" },
  ],
  fields: [
    // Hero
    defineField({
      name: "heroIntro",
      title: "Hero — Introduction",
      description: "Short sentence shown under the logo.",
      type: "text",
      rows: 2,
      group: "hero",
    }),
    defineField({
      name: "heroCtas",
      title: "Hero — Buttons",
      type: "array",
      of: [defineArrayMember({ type: "ctaButton" })],
      group: "hero",
    }),

    // What we stand for
    defineField({
      name: "standForTitle",
      title: "Section Title",
      type: "string",
      initialValue: "What we stand for",
      group: "standFor",
    }),
    defineField({
      name: "visionTitle",
      title: "Vision — Title",
      type: "string",
      initialValue: "Our Vision",
      validation: (rule) => rule.required(),
      group: "standFor",
    }),
    defineField({
      name: "visionText",
      title: "Vision — Text",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
      group: "standFor",
    }),
    defineField({
      name: "missionTitle",
      title: "Mission — Title",
      type: "string",
      initialValue: "Our Mission",
      validation: (rule) => rule.required(),
      group: "standFor",
    }),
    defineField({
      name: "missionText",
      title: "Mission — Text",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
      group: "standFor",
    }),
    defineField({
      name: "principlesTitle",
      title: "Principles — Title",
      type: "string",
      initialValue: "Our Principles",
      validation: (rule) => rule.required(),
      group: "standFor",
    }),
    defineField({
      name: "principles",
      title: "Principles — Items",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "principle",
          fields: [
            defineField({
              name: "lead",
              title: "Lead",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "text",
              title: "Text",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "lead", subtitle: "text" },
          },
        }),
      ],
      validation: (rule) => rule.required().min(1),
      group: "standFor",
    }),

    // What we do
    defineField({
      name: "whatWeDoTitle",
      title: "Section Title",
      type: "string",
      initialValue: "What we do",
      group: "whatWeDo",
    }),
    defineField({
      name: "objectivesTitle",
      title: "Objectives — Title",
      type: "string",
      initialValue: "Our Objectives",
      validation: (rule) => rule.required(),
      group: "whatWeDo",
    }),
    defineField({
      name: "objectives",
      title: "Objectives — Items",
      type: "array",
      of: [{ type: "string" }],
      validation: (rule) => rule.required().min(1),
      group: "whatWeDo",
    }),
    defineField({
      name: "workTitle",
      title: "Our Work — Title",
      type: "string",
      initialValue: "Our Work",
      group: "whatWeDo",
    }),
    defineField({
      name: "workText",
      title: "Our Work — Text",
      type: "text",
      rows: 3,
      group: "whatWeDo",
    }),
    defineField({
      name: "workCtas",
      title: "Our Work — Buttons",
      type: "array",
      of: [defineArrayMember({ type: "ctaButton" })],
      group: "whatWeDo",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Home Page" };
    },
  },
});
