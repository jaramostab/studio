import { config } from 'dotenv';
config();

import '@/ai/flows/trigger-manual-check-flow.ts';
import '@/ai/flows/automated-access-grant.ts';