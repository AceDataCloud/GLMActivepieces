import { createPiece } from '@activepieces/pieces-framework';
import { completeTextAction } from './lib/actions/complete-text';
import { aceAuth } from './lib/auth';

export const aceGlm = createPiece({
  displayName: 'Ace Data Cloud GLM',
  description: 'Run a GLM-5 Turbo text completion with an Ace Data Cloud application key.',
  logoUrl: 'https://cdn.acedata.cloud/uploads/71c11f3e-043a-4974-833d-a346d489a232',
  authors: ['Ace Data Cloud'],
  minimumSupportedRelease: '0.94.0',
  auth: aceAuth,
  actions: [completeTextAction],
  triggers: []
});
