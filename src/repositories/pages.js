// Only this folder reads data files. To add a database, change these functions and keep their return shapes.
import { createPage } from '@/models/page';

export async function getPage(slug) {
  try {
    return createPage({ slug, ...(await import(`@/data/pages/${slug}.json`)).default });
  } catch {
    return null;
  }
}
