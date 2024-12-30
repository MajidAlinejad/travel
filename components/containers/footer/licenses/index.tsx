import { AIRA } from './aira';
import { CAO } from './cao';
import { Enamad } from './e-namad';
import { ICHTO } from './ichto';
import { Samandehi } from './samandehi';
import { TNemad } from './t-nemad';

export const Licenses = () => {
  return (
    <div className="grid grid-cols-6 place-items-center gap-y-4 max-xl:grid-cols-3 max-lg:grid-cols-6 max-md:grid-cols-6 max-sm:grid-cols-4">
      <Enamad />
      <AIRA />
      <ICHTO />
      <Samandehi />
      <CAO />
      <TNemad />
    </div>
  );
};
