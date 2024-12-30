import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import Component from '.';

describe('collapse-search-bus', () => {
  it('renders with the source ', async () => {
    const { container, getByText } = render(
      <NextIntlClientProvider>
        <Component
          defaultValue={{
            depart: '2020-01-01',
            destnation: { id: '1', name: 'CITY1' },
            source: { id: '1', name: 'CITY2' },
          }}
        />
      </NextIntlClientProvider>
    );

    expect(container).toContainHTML('CITY1');
    expect(container).toContainHTML('CITY2');
    expect(container).toContainHTML('۱۱ دی');
  });
});
