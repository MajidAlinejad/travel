import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import Component from '.';

describe('search-accommodation', () => {
  it('renders with the source ', async () => {
    const { container, getByText } = render(
      <NextIntlClientProvider>
        <Component
          defaultValue={{
            depart: '2020-01-01',
            destnation: { name: 'CITY1', id: '1' },
            source: { id: '1', name: 'CITY2' },
          }}
          onSubmit={() => {}}
        />
      </NextIntlClientProvider>
    );

    expect(container).toContainHTML('CITY1');
    expect(container).toContainHTML('CITY2');
    expect(container).toContainHTML('11 دی');
  });
});
