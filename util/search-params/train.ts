import {
  CITYS_LIST_MOCK,
  CLASS_OPTIONS,
  WAY_OPTIONS,
} from '@/components/__mocks__/combos.mjs';
import { TrainSearchSchema } from '@/schemas/search';
import { ReadonlyURLSearchParams } from 'next/navigation';
import { z } from 'zod';
import { getParamFromSchema, setParamFromSchema } from '.';

type Schema = z.infer<typeof TrainSearchSchema>;

type ISchema = Omit<Schema, 'range'> & {
  depart: string;
  return: string;
};

export const getTrainSearchParam = (
  params: ReadonlyURLSearchParams
): Schema => {
  const get = getParamFromSchema(params);
  //
  const departDate = get<ISchema>('depart') as string;
  const returnDate = get<ISchema>('return') as string;
  const adult = Number(get<ISchema['passenger']>('adult'));
  const child = Number(get<ISchema['passenger']>('child'));
  const baby = Number(get<ISchema['passenger']>('baby'));
  const sourceId = get<ISchema>('source') as string;
  const destnationId = get<ISchema>('destnation') as string;
  const coupeID = get<ISchema>('coupe') as string;
  const wayId = get<ISchema>('way') as string;
  //
  const way = WAY_OPTIONS.find(item => item.id === +wayId);
  const coupe = CLASS_OPTIONS.find(item => item.id === coupeID);
  const source = CITYS_LIST_MOCK.find(item => item.id === sourceId);
  const destnation = CITYS_LIST_MOCK.find(item => item.id === destnationId);

  return {
    passenger: { adult, baby, child },
    range: [departDate, returnDate],
    source: source as ISchema['source'],
    destnation: destnation as ISchema['destnation'],
    coupe: coupe,
    way: way,
  };
};

export const setTrainSearchParam = (data: Schema): URLSearchParams => {
  const params = new URLSearchParams();
  const set = setParamFromSchema(params);
  set<ISchema>('source', `${data.source?.id}`);
  set<ISchema>('destnation', `${data.destnation?.id}`);
  set<ISchema['passenger']>('adult', `${data.passenger?.adult}`);
  set<ISchema['passenger']>('child', `${data.passenger?.child}`);
  set<ISchema['passenger']>('baby', `${data.passenger?.baby}`);
  set<ISchema>('depart', `${data.range?.[0]}`);
  set<ISchema>('return', `${data.range?.[1]}`);

  set<ISchema>('way', `${data.way?.id}`);
  set<ISchema>('coupe', `${data.coupe?.id}`);

  return params;
};
