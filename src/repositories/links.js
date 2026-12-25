// Only this folder reads data files. To add a database, change these functions and keep their return shapes.
import groups from '@/data/linkGroups.json';

export const getLinkGroups = async () => groups;
