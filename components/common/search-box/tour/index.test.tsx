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
            passenger: {
              adult: 1,
              baby: 2,
              child: 4,
            },
            range: ['2020-01-01', '2020-02-01'],
            destnation: { id: '1', name: 'CITY1' },
            source: { id: '1', name: 'CITY2' },
          }}
          onSubmit={() => {}}
        />
      </NextIntlClientProvider>
    );

    expect(container).toContainHTML('CITY1');
    expect(container).toContainHTML('CITY2');
    expect(container).toContainHTML('<span>۷</span>');
    expect(container).toContainHTML('12 بهمن');
    expect(container).toContainHTML('11 دی');
  });
});
