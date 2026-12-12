const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '/api';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }
  return data as T;
}

export const api = {
  health: () => request<{ status: string; database: string }>('/health'),
  getInsights: () => request<{ insights: import('../types').InsightArticle[] }>('/insights'),
  getInsightBySlug: (slug: string) =>
    request<{ insight: import('../types').InsightArticle }>(`/insights/${encodeURIComponent(slug)}`),
  getCaseStudyBySlug: (slug: string) =>
    request<{ caseStudy: import('../types').CaseStudy }>(`/case-studies/${encodeURIComponent(slug)}`),
  search: (q: string) =>
    request<{ query: string; total: number; results: import('../types').SearchResultItem[] }>(
      `/search?q=${encodeURIComponent(q)}`
    ),
  submitInquiry: (payload: {
    name: string;
    workEmail: string;
    company: string;
    interest: string;
    projectDetails: string;
  }) =>
    request<{ message: string; inquiryId: number }>('/inquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  scheduleConsultation: (payload: {
    name: string;
    email: string;
    preferredDate: string;
    timeSlot: string;
    topic: string;
  }) =>
    request<{ message: string; consultationId: number }>('/consultations', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  subscribeNewsletter: (email: string) =>
    request<{ alreadySubscribed: boolean; message: string }>('/newsletter', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
  getAppointmentAvailability: (date: string, focus: import('../types').AppointmentFocus) =>
    request<{
      date: string;
      focus: import('../types').AppointmentFocus;
      slots: import('../types').AppointmentSlot[];
    }>(`/appointments/availability?date=${encodeURIComponent(date)}&focus=${encodeURIComponent(focus)}`),
  createAppointment: (payload: {
    focusArea: import('../types').AppointmentFocus;
    fullName: string;
    email: string;
    phone: string;
    companyName?: string;
    meetingMode: import('../types').MeetingMode;
    appointmentDate: string;
    timeSlot: string;
    notes: string;
  }) =>
    request<{ message: string; appointment: import('../types').AppointmentRecord }>('/appointments', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  listAppointments: (focus?: import('../types').AppointmentFocus) =>
    request<{ total: number; appointments: import('../types').AppointmentRecord[] }>(
      focus ? `/appointments?focus=${encodeURIComponent(focus)}` : '/appointments'
    ),
  cancelAppointment: (bookingRef: string) =>
    request<{ message: string; appointment: import('../types').AppointmentRecord }>(
      `/appointments/${encodeURIComponent(bookingRef)}/cancel`,
      { method: 'PATCH' }
    ),
};
