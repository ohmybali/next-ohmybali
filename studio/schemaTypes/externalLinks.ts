import type { Rule } from '@sanity/types';

export default{
  name: 'externalLinks',
  title: 'Внешние ссылки',
  type: 'document',
  fields:[
    {
      name: 'instagram',
      type: 'url',
      title: 'Instagram',
      validation: (Rule: Rule) => Rule.required(),
      description: "Ссылка на Instagram",
    },
    {
      name: 'whatsapp',
      type: 'url',
      title: 'WhatsApp',
      validation: (Rule: Rule) => Rule.required(),
      description: "Ссылка на WhatsApp",
    },
    {
      name: 'telegram',
      type: 'url',
      title: 'Telegram',
      validation: (Rule: Rule) => Rule.required(),
      description: "Ссылка на Telegram",
    },
  ]
}