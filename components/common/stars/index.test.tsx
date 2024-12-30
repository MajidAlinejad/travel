import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import Component from '.';

describe('Stars', () => {
  it('renders the exact content', async () => {
    const { container, getByText } = render(
      <NextIntlClientProvider>
        <Component from={10} rate={10} till={false} />
      </NextIntlClientProvider>
    );

    expect(getByText('۱۰')).toBeInTheDocument();
  });
});
