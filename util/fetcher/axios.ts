import type {
  AxiosError,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import AxiosInstance from 'axios';

import { BASE_URL } from '@/next.constants.mjs';
import { switchResponse } from '@/util/query-handler/handler';

export interface BaseResponse<T> {
  message: string;
  status: string;
  data: T;
}

export const AXIOS_INSTANCE = AxiosInstance.create({
  baseURL: BASE_URL as string,
}); // use your own URL here or environment variable

/** configration for api request like header authorization  */
const configAxiosRequest = (
  config: InternalAxiosRequestConfig<unknown>
): InternalAxiosRequestConfig<unknown> => {
  //handle Errors in request
  return config;
};

/** this situation happen when request does not even send to network or internet */
const onAxiosRequestError = (error: AxiosError): Promise<AxiosError> => {
  return Promise.reject(error);
};

AXIOS_INSTANCE.interceptors.response.use(
  res => res,
  async error => Promise.reject(error.response?.data || 'Something went wrong')
);

/** handle Response of api response  */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const onAxiosResponse = (
  response: AxiosResponse<BaseResponse<unknown>>
): AxiosResponse => {
  return response;
};

/** handle api response errors */
const onAxiosResponseError = (error: AxiosError): Promise<AxiosError> => {
  if (error.response) {
    /** this situation happen when request return a response with error object that contain a status code */

    switchResponse(error.response.status)(error);
  } else if (error.request) {
    /** this situation happen when request does not return means that request fail duo to network error or sth like that */
    console.warn('check your network Connection');
  } else {
    switchResponse(error.status)(error);
  }

  return Promise.reject(error);
};

/** handle axios response for errors and etc.. */
AXIOS_INSTANCE.interceptors.response.use(onAxiosResponse, onAxiosResponseError);
/** set axios request's header configration like autorization */
AXIOS_INSTANCE.interceptors.request.use(
  configAxiosRequest,
  onAxiosRequestError
);

//
// add a second `options` argument here if you want to pass extra options to each generated query
export const axios = <T>(
  config: AxiosRequestConfig,

  options?: AxiosRequestConfig
): Promise<BaseResponse<T>> => {
  // eslint-disable-next-line import/no-named-as-default-member
  const source = AxiosInstance.CancelToken.source();
  const promise = AXIOS_INSTANCE({
    ...config,

    ...options,

    cancelToken: source.token,
  }).then(({ data }) => data);

  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-expect-error
  promise.cancel = () => {
    source.cancel('Query was cancelled');
  };

  return promise;
};

// In some case with react-query and swr you want to be able to override the return error type so you can also do it here like this

export type ErrorType<Error> = AxiosError<Error>;
