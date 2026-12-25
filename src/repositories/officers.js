// Only this folder reads data files. To add a database, change these functions and keep their return shapes.
import records from '@/data/officers.json';
import { createOfficer } from '@/models/officer';

export const getOfficers = async () => records.map(createOfficer);
