import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'category',
  title: 'Catégorie',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Titre',
      type: 'string',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'color',
      title: 'Couleur',
      type: 'string',
      options: {
        list: [
          {title: 'Teal (Conseils)', value: 'teal'},
          {title: 'Rouge (Urgences)', value: 'red'},
          {title: 'Or (Rénovation)', value: 'gold'},
          {title: 'Bleu (Entretien)', value: 'blue'},
          {title: 'Vert (Économies)', value: 'green'},
        ],
      },
      initialValue: 'teal',
    }),
  ],
})
