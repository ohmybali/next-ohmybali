import type { Rule } from '@sanity/types';

export default {
  name: 'addressType',
  title: 'Адрес',
  type: 'document',
  fields: [
    {
      name: 'address_ru',
      title: 'Адрес RU',
      type: 'array',
      of: [{ type: 'block' }],
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      name: 'address_en',
      title: 'Адрес EN',
      type: 'array',
      of: [{ type: 'block' }],
      validation: (Rule: Rule) => Rule.required(),
    }
  ]
}