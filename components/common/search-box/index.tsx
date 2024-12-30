import Accommodation from './accommodation';
import Bus from './bus';
import FlightIn from './flight-in';
import FlightOut from './flight-out';
import Hotel from './hotel';
import MegaSearch from './mega';
import MiniSearch from './mini';
import Tour from './tour';
import Train from './train';

const Searchbox = {
  MiniSearch,
  MegaSearch,
  Mega: {
    Bus,
    Accommodation,
    FlightIn,
    FlightOut,
    Hotel,
    Tour,
    Train,
  },
};

export default Searchbox;
