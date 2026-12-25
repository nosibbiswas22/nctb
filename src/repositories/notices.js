// Only this folder reads data files. To add a database, change these functions and keep their return shapes.
import records from '@/data/notices.json';
import { createNotice } from '@/models/notice';

export const getNotices = async () => records.map(createNotice);
