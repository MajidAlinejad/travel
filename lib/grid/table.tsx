'use client';

import { AG_GRID_LOCALE_IR } from '@/i18n/grid';
import { AgGridReact, AgGridReactProps } from 'ag-grid-react';

const IvTable = <T,>(props: AgGridReactProps<T>) => {
  return <AgGridReact {...props} localeText={AG_GRID_LOCALE_IR} enableRtl />;
};

export default IvTable;
