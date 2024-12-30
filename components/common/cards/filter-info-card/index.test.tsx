import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import Component from '.';

describe('Filter-info-card', () => {
  it('renders the exact same props ', async () => {
    const { container, getByText } = render(
      <NextIntlClientProvider>
        <Component value="VALUE" title="TITLE" />
      </NextIntlClientProvider>
    );

    expect(getByText('VALUE')).toBeInTheDocument();
    expect(getByText('TITLE')).toBeInTheDocument();
  });
});
