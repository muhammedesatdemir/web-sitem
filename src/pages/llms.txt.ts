import type { APIRoute } from 'astro';
import { llmsText } from '../data/llms';
export const GET: APIRoute = () => llmsText(false);
