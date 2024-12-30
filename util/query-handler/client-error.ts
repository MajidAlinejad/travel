import type { AxiosError } from 'axios';

export const on400 = (error: AxiosError) => {
  console.error('400', error.response, error.request);
};

export const on401 = async (error: AxiosError) => {
  console.error('401', error.response, error.request);
};
export const on403 = (error: AxiosError) => {
  console.error('403', error.response, error.request);
};
export const on404 = (error: AxiosError) => {
  console.error('404', error.response, error.request);
  // store.dispatch(updateVisualStore({ errors: true }));
};
export const on405 = (error: AxiosError) => {
  console.error('405', error.response, error.request);
};
export const on408 = (error: AxiosError) => {
  console.error('408', error.response, error.request);
};
export const on429 = (error: AxiosError) => {
  console.error('429', error.response, error.request);
};
