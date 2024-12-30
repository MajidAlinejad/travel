import { ReadonlyURLSearchParams } from 'next/navigation';

export const getParamFromSchema = <T>(params: ReadonlyURLSearchParams) => {
  return function get<T>(item: keyof T) {
    return params.get(item as any);
  };
};

export const setParamFromSchema = (params: URLSearchParams) => {
  return function set<T>(item: keyof T, value: string) {
    params.set(item as string, value);
  };
};
