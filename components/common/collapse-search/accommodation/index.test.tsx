import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import Component from '.';

describe('collapse-search-accommodation', () => {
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
            source: { id: '1', name: 'CITY' },
          }}
        />
      </NextIntlClientProvider>
    );

    expect(container).toContainHTML('CITY');
    expect(container).toContainHTML('۷ passenger');
    expect(container).toContainHTML('۱۲ بهمن');
    expect(container).toContainHTML('۱۱ دی');
  });
});
