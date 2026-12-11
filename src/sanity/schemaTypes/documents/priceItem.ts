import { defineField, defineType } from "sanity";

export const priceItem = defineType({
  name: "priceItem",
  title: "Price item",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Квартира", value: "apartment" },
          { title: "Дом", value: "house" },
          { title: "Офис", value: "office" },
          { title: "Дополнительно", value: "extra" },
        ],
      },
    }),
    defineField({
      name: "price",
      title: "Price (BYN)",
      type: "number",
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: "unit",
      title: "Unit",
      type: "string",
      description: 'e.g. "м²", "комната", "услуга"',
      initialValue: "услуга",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "order",
      title: "Sort order",
      type: "number",
      initialValue: 0,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "price", unit: "unit" },
    prepare: ({ title, subtitle, unit }) => ({
      title,
      subtitle: `${subtitle} BYN / ${unit}`,
    }),
  },
});
