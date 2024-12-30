import type { AxiosError } from 'axios';

import { on400, on401, on403, on404, on405, on408, on429 } from './client-error';
import { on500, on502, on503, on504, on511, onDefault } from './server-error';
export interface ResponseStatsType {
  [statusCode: string]: (payload: AxiosError) => void;
}
export const responseStatus: ResponseStatsType = {
  _400: (error) => on400(error),
  _401: (error) => on401(error),
  _403: (error) => on403(error),
  _404: (error) => on404(error),
  _405: (error) => on405(error),
  _408: (error) => on408(error),
  _429: (error) => on429(error),
  _500: (error) => on500(error),
  _502: (error) => on502(error),
  _503: (error) => on503(error),
  _504: (error) => on504(error),
  _511: (error) => on511(error),
  _default: (error) => onDefault(error),
};

export const switchResponse = (status: unknown) => {
  return responseStatus['_' + status] || responseStatus._default;
};
