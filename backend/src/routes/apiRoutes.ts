import { Router } from 'express';
import {
  createConsultation,
  createInquiry,
  getCaseStudyBySlug,
  getHealth,
  getInsightBySlug,
  listInsights,
  subscribeNewsletter,
  unifiedSearch,
} from '../controllers/apiController.js';

import {
  cancelAppointment,
  createAppointment,
  getAppointmentAvailability,
  listAppointments,
} from '../controllers/appointmentsController.js';

export const apiRouter = Router();

apiRouter.get('/health', getHealth);
apiRouter.get('/insights', listInsights);
apiRouter.get('/insights/:slug', getInsightBySlug);
apiRouter.get('/case-studies/:slug', getCaseStudyBySlug);
apiRouter.get('/search', unifiedSearch);
apiRouter.post('/inquiries', createInquiry);
apiRouter.post('/consultations', createConsultation);
apiRouter.post('/newsletter', subscribeNewsletter);

apiRouter.get('/appointments/availability', getAppointmentAvailability);
apiRouter.post('/appointments', createAppointment);
apiRouter.get('/appointments', listAppointments);
apiRouter.patch('/appointments/:bookingRef/cancel', cancelAppointment);
