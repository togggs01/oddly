import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://oddly.vercel.app';
  const lastModified = '2026-12-01';

  return [
    { url: baseUrl, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/explore`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/experiments`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/experiments/random-discovery`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/experiments/dont-click`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/experiments/random-questions`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/experiments/internet-aura`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/experiments/digital-experiments`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/experiments/message-for-you`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/experiments/who-are-you`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: 'monthly', priority: 0.6 },
  ];
}
