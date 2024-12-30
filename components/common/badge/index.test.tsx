import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import Component from '.';

describe('Badge', () => {
  it('renders the exact content', async () => {
    const { container, getByText } = render(
      <NextIntlClientProvider>
        <Component title="HELLO" onRemove={() => {}} />
      </NextIntlClientProvider>
    );

    expect(getByText('HELLO')).toBeInTheDocument();
  });
});
