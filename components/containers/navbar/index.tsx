'use client';
import { Media } from '@/util/configs/responsive';
import { MegaNavbar } from './mega';
import { MicroNavbar } from './micro';

const Nav = {
  MegaNavbar,
  MicroNavbar,
};

const Navbar = () => {
  return (
    <div>
      <Media greaterThanOrEqual="md">
        <Nav.MegaNavbar />
      </Media>
      <Media lessThan="md">
        <Nav.MicroNavbar />
      </Media>
    </div>
  );
};

export default Navbar;
