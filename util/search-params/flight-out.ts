import {
  CLASS_OPTIONS,
  WAY_OPTIONS,
  WORLD_AIRPORTS_LIST_MOCK,
} from '@/components/__mocks__/combos.mjs';
import { FlightOutSearchSchema } from '@/schemas/search';
import { ReadonlyURLSearchParams } from 'next/navigation';
import { z } from 'zod';
import { getParamFromSchema, setParamFromSchema } from '.';

type Schema = z.infer<typeof FlightOutSearchSchema>;

type ISchema = Omit<Schema, 'range'> & {
  depart: string;
  return: string;
};

export const getFlightOutSearchParam = (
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
  const flightClassID = get<ISchema>('class') as string;
  const wayId = get<ISchema>('way') as string;
  //
  const way = WAY_OPTIONS.find(item => item.id === +wayId);
  const flightClass = CLASS_OPTIONS.find(item => item.id === flightClassID);
  const source = WORLD_AIRPORTS_LIST_MOCK.find(item => item.id === sourceId);
  const destnation = WORLD_AIRPORTS_LIST_MOCK.find(
    item => item.id === destnationId
  );

  return {
    passenger: { adult, baby, child },
    range: [departDate, returnDate],
    source: source as Schema['source'],
    destnation: destnation as Schema['destnation'],
    class: flightClass,
    way: way,
  };
};

export const setFlightOutSearchParam = (data: Schema): URLSearchParams => {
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
  set<ISchema>('class', `${data.class?.id}`);

  return params;
};
