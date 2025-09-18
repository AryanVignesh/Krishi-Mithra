import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-activity-logs.ts';
import '@/ai/flows/translate-crop-advisory.ts';
import '@/ai/flows/generate-initial-farm-profile.ts';