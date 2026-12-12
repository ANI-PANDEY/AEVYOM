import type { Request, Response } from 'express';
import { db } from '../db/database.js';
import { SEARCHABLE_CATALOG } from '../data/seed.js';
import {
  consultationSchema,
  inquirySchema,
  newsletterSchema,
} from '../validators/schemas.js';

interface InsightRow {
  id: number;
  slug: string;
  title: string;
  category: string;
  published_at: string;
  read_time: string;
  author_name: string;
  author_role: string;
  summary: string;
  content: string;
  tags_json: string;
  featured: number;
}

interface CaseStudyRow {
  id: number;
  slug: string;
  client_sector: string;
  headline: string;
  summary: string;
  tags_json: string;
  metrics_json: string;
  before_workflow_json: string;
  after_workflow_json: string;
  architecture_stack_json: string;
  content: string;
}

function formatInsight(row: InsightRow, includeContent = false) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    publishedAt: row.published_at,
    readTime: row.read_time,
    author: {
      name: row.author_name,
      role: row.author_role,
    },
    summary: row.summary,
    tags: JSON.parse(row.tags_json) as string[],
    featured: Boolean(row.featured),
    ...(includeContent ? { content: row.content } : {}),
  };
}

export function getHealth(_req: Request, res: Response): void {
  const row = db.prepare('SELECT COUNT(*) as insightsCount FROM insights').get() as {
    insightsCount: number;
  };
  res.json({
    status: 'ok',
    service: 'aevyom-backend',
    timestamp: new Date().toISOString(),
    database: 'connected',
    seededInsights: row.insightsCount,
  });
}

export function listInsights(_req: Request, res: Response): void {
  const rows = db
    .prepare('SELECT * FROM insights ORDER BY id ASC')
    .all() as unknown as InsightRow[];
  res.json({
    insights: rows.map((row) => formatInsight(row, true)),
  });
}

export function getInsightBySlug(req: Request, res: Response): void {
  const slug = String(req.params.slug);
  const row = db
    .prepare('SELECT * FROM insights WHERE slug = ?')
    .get(slug) as unknown as InsightRow | undefined;

  if (!row) {
    res.status(404).json({ error: 'Insight article not found' });
    return;
  }

  res.json({ insight: formatInsight(row, true) });
}

export function getCaseStudyBySlug(req: Request, res: Response): void {
  const slug = String(req.params.slug);
  const row = db
    .prepare('SELECT * FROM case_studies WHERE slug = ?')
    .get(slug) as unknown as CaseStudyRow | undefined;

  if (!row) {
    res.status(404).json({ error: 'Case study not found' });
    return;
  }

  res.json({
    caseStudy: {
      id: row.id,
      slug: row.slug,
      clientSector: row.client_sector,
      headline: row.headline,
      summary: row.summary,
      tags: JSON.parse(row.tags_json) as string[],
      metrics: JSON.parse(row.metrics_json),
      beforeWorkflow: JSON.parse(row.before_workflow_json),
      afterWorkflow: JSON.parse(row.after_workflow_json),
      architectureStack: JSON.parse(row.architecture_stack_json) as string[],
      content: row.content,
    },
  });
}

export function unifiedSearch(req: Request, res: Response): void {
  const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

  const insightRows = db
    .prepare('SELECT id, slug, title, category, summary, published_at, read_time FROM insights')
    .all() as unknown as Array<{
    id: number;
    slug: string;
    title: string;
    category: string;
    summary: string;
    published_at: string;
    read_time: string;
  }>;

  const insightItems = insightRows.map((row) => ({
    id: row.slug,
    title: row.title,
    description: row.summary,
    category: 'Insight',
    meta: `${row.published_at} • ${row.read_time}`,
    href: '#insights',
    slug: row.slug,
  }));

  const allItems = [
    ...SEARCHABLE_CATALOG.products,
    ...SEARCHABLE_CATALOG.services,
    ...SEARCHABLE_CATALOG.industries,
    ...insightItems,
  ];

  const results = rawQuery
    ? allItems.filter(
        (item) =>
          item.title.toLowerCase().includes(rawQuery) ||
          item.description.toLowerCase().includes(rawQuery) ||
          item.category.toLowerCase().includes(rawQuery)
      )
    : allItems.slice(0, 8);

  res.json({
    query: rawQuery,
    total: results.length,
    results,
  });
}

export function createInquiry(req: Request, res: Response): void {
  const parsed = inquirySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'Validation failed',
      details: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const { name, workEmail, company, interest, projectDetails } = parsed.data;
  const result = db
    .prepare(
      `INSERT INTO inquiries (name, work_email, company, interest, project_details)
       VALUES (?, ?, ?, ?, ?)`
    )
    .run(name, workEmail, company, interest, projectDetails);

  res.status(201).json({
    message: 'Thank you. An AEVYOM solutions architect will reach out within 1 business day.',
    inquiryId: Number(result.lastInsertRowid),
  });
}

export function createConsultation(req: Request, res: Response): void {
  const parsed = consultationSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'Validation failed',
      details: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const { name, email, preferredDate, timeSlot, topic } = parsed.data;
  const result = db
    .prepare(
      `INSERT INTO consultations (name, email, preferred_date, time_slot, topic)
       VALUES (?, ?, ?, ?, ?)`
    )
    .run(name, email, preferredDate, timeSlot, topic);

  res.status(201).json({
    message: `Consultation confirmed for ${preferredDate} (${timeSlot}). Calendar invite dispatched to ${email}.`,
    consultationId: Number(result.lastInsertRowid),
  });
}

export function subscribeNewsletter(req: Request, res: Response): void {
  const parsed = newsletterSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'Please enter a valid email address.',
      details: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const email = parsed.data.email.toLowerCase();
  const existing = db
    .prepare('SELECT id FROM newsletter_subscribers WHERE email = ?')
    .get(email) as { id: number } | undefined;

  if (existing) {
    res.status(200).json({
      alreadySubscribed: true,
      message: 'You are already subscribed to AEVYOM Engineering & Product updates.',
    });
    return;
  }

  db.prepare('INSERT INTO newsletter_subscribers (email) VALUES (?)').run(email);
  res.status(201).json({
    alreadySubscribed: false,
    message: 'Subscribed! Welcome to AEVYOM Engineering Perspectives.',
  });
}
