import { type SanityDocument } from "next-sanity";
import { client } from "@/sanity/lib/client";

import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import Ohmy from "@/components/Ohmy";
import WhyUs from "@/components/WhyUs";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Left from "@/components/Left";
import Right from "@/components/Right";

const POSTS_QUERY = `*[ _type == "directions" ]{_id, title_ru, image, content_ru, order} | order(order asc)`;
const MAIN_QUERY = `*[_type == "mainType" ]{_id, title_ru, image, content_ru} | order(_createdAt desc)`;
const CONTACTS_QUERY = `*[_type == "contactsType" ]{_id, content_ru, order} | order(order asc)`;
const EXTERNAL_LINKS_QUERY = '*[_type == "externalLinks"]{_id, instagram, whatsapp, telegram}';
const ADDRESS_QUERY = '*[_type == "addressType"]{_id, address_en, address_ru}';

export const dynamic = "force-dynamic"; 

export default async function Home() {
  const posts = await client.fetch<SanityDocument[]>(POSTS_QUERY);
  const main = await client.fetch<SanityDocument[]>(MAIN_QUERY);
  const contacts = await client.fetch<SanityDocument[]>(CONTACTS_QUERY);
  const externalLinks = await client.fetch<SanityDocument[]>(EXTERNAL_LINKS_QUERY);
  const address = await client.fetch<SanityDocument[]>(ADDRESS_QUERY);
  
  const main_hero = main[1];
  const aboutUs = main[0];
  const mission = main[3];
  const whyus = main[2];
  const links = externalLinks?.[0];

  const cleanPosts = posts.map(post =>({
    _id: post.id,
    title_ru: post.title_ru || "",
    title_en: post.title_en || "",
  }));

  return (
    <main>
      <Header posts={cleanPosts} body={main_hero.content_ru} eng={false} />
      {links && (
        <Left
          instagram={links.instagram}
          whatsapp={links.whatsapp}
          telegram={links.telegram}
        />
      )}
      <Right />
      <Hero img={main_hero.image} />
      <AboutUs id={aboutUs.title_ru} img={aboutUs.image} body={aboutUs.content_ru} id2={mission.title_ru} img2={mission.image} body2={mission.content_ru} />

      {posts.map((post, index) => (
        <div key={post._id}>
          <Ohmy id={post.title_ru} odd={index % 2 !== 1} img={post.image} body={post.content_ru} />
        </div>
      ))}

      <WhyUs id={whyus.title_ru} img={whyus.image} body={whyus.content_ru} />
      <Footer contacts={contacts} eng={false} address={address} />
    </main>
  );
}

