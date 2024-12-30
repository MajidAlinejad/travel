import { CITYS_LIST_MOCK } from '@/components/__mocks__/combos.mjs';
import { BusSearchSchema } from '@/schemas/search';
import { ReadonlyURLSearchParams } from 'next/navigation';
import { z } from 'zod';
import { getParamFromSchema, setParamFromSchema } from '.';

type Schema = z.infer<typeof BusSearchSchema>;

type ISchema = Schema;

export const getBusSearchParam = (params: ReadonlyURLSearchParams): Schema => {
  const get = getParamFromSchema(params);
  //
  const departDate = get<ISchema>('depart') as string;
  const sourceId = get<ISchema>('source') as string;
  const destnationId = get<ISchema>('destnation') as string;
  //
  const source = CITYS_LIST_MOCK.find(item => item.id === sourceId);
  const destnation = CITYS_LIST_MOCK.find(item => item.id === destnationId);

  return {
    depart: departDate,
    source: source as ISchema['source'],
    destnation: destnation as ISchema['destnation'],
  };
};

export const setBusSearchParam = (data: Schema): URLSearchParams => {
  const params = new URLSearchParams();
  const set = setParamFromSchema(params);
  set<ISchema>('source', `${data.source?.id}`);
  set<ISchema>('destnation', `${data.destnation?.id}`);
  set<ISchema>('depart', `${data.depart}`);
  return params;
};
