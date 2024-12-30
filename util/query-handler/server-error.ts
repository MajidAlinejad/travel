import type { AxiosError } from 'axios';

export const on500 = (error: AxiosError) => {
  console.error('500', error.response, error.request);
};

export const on502 = (error: AxiosError) => {
  console.error('502', error.response, error.request);
};
export const on503 = (error: AxiosError) => {
  console.error('503', error.response, error.request);
};
export const on504 = (error: AxiosError) => {
  console.error('504', error.response, error.request);
};
export const on511 = (error: AxiosError) => {
  console.error('511', error.response, error.request);
};

export const onDefault = (error: AxiosError) => {
  // toast.error(`unknown responce error`);
  console.error('unknown responce error', error.response, error.request);
};
