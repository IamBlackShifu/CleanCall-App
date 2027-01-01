export type PreviewFields = { rate: string; areas: string };
export type PreviewProfile = { hourlyRatePence: number; serviceAreas: string[] };
export type PreviewErrors = Partial<Record<keyof PreviewFields, string>>;
export type PreviewState = {
  fields: PreviewFields;
  stage: 'editing' | 'review' | 'pending';
  profile: PreviewProfile | null;
  errors: PreviewErrors;
};
export type PreviewAction =
  | { type: 'change'; field: keyof PreviewFields; value: string }
  | { type: 'review' } | { type: 'submit' } | { type: 'edit' } | { type: 'reset' };

export function initialPreview(): PreviewState {
  return { fields: { rate: '20.00', areas: 'E1, E2' }, stage: 'editing', profile: null, errors: {} };
}

/** Local rehearsal only. This is not server validation or a vetting decision. */
export function validatePreview(fields: PreviewFields): { profile: PreviewProfile | null; errors: PreviewErrors } {
  const errors: PreviewErrors = {};
  const rate = fields.rate.trim();
  // Convert decimal text to integer pence without floating-point multiplication.
  const validRate = /^(0|[1-9][0-9]{0,8})(\.[0-9]{1,2})?$/.test(rate);
  const [pounds, fraction = ''] = rate.split('.');
  const pence = validRate ? Number(pounds) * 100 + Number(fraction.padEnd(2, '0')) : 0;
  if (!validRate || pence <= 0) errors.rate = 'Enter your hourly rate in pounds, for example 20.50, with up to two decimal places.';
  const tokens = fields.areas.toUpperCase().split(',').map(area => area.trim());
  if (fields.areas.length > 100 || tokens.length > 10 || tokens.some(area => !/^[A-Z]{1,2}[0-9][A-Z0-9]?$/.test(area))) {
    errors.areas = 'Enter 1 to 10 outward postcode areas separated by commas, for example E1, SW1A. Do not enter a full address or postcode.';
  }
  if (Object.keys(errors).length) return { profile: null, errors };
  return { profile: { hourlyRatePence: pence, serviceAreas: [...new Set(tokens)] }, errors: {} };
}

export function previewReducer(state: PreviewState, action: PreviewAction): PreviewState {
  switch (action.type) {
    case 'reset': return initialPreview();
    case 'change': return { fields: { ...state.fields, [action.field]: action.value }, stage: 'editing', profile: null, errors: {} };
    case 'edit': return { ...state, stage: 'editing', profile: null, errors: {} };
    case 'review': {
      if (state.stage !== 'editing') return state;
      const result = validatePreview(state.fields);
      return { ...state, ...result, stage: result.profile ? 'review' : 'editing' };
    }
    case 'submit': return state.stage === 'review' && state.profile ? { ...state, stage: 'pending' } : state;
  }
}
