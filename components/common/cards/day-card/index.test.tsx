import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import Component from '.';

describe('day-card', () => {
  it('renders the is full card ', async () => {
    const { container, getByText } = render(
      <NextIntlClientProvider>
        <Component value="2020-01-01" isFull />
      </NextIntlClientProvider>
    );

    expect(getByText('تکمیل ظرفیت')).toBeInTheDocument();
  });

  it('renders the exact price', async () => {
    const { container, getByText } = render(
      <NextIntlClientProvider>
        <Component value="2020-01-01" price={2000} />
      </NextIntlClientProvider>
    );

    expect(container).toContainHTML('<span class="">۲٬۰۰۰</span>');
  });

  it('renders the cheap card', async () => {
    const { container, getByText } = render(
      <NextIntlClientProvider>
        <Component value="2020-01-01" price={2000} isCheap />
      </NextIntlClientProvider>
    );

    expect(container).toContainHTML(
      '<span class="text-base-success">۲٬۰۰۰</span>'
    );
  });

  it('renders the expensive card', async () => {
    const { container, getByText } = render(
      <NextIntlClientProvider>
        <Component value="2020-01-01" price={2000} isExpensive />
      </NextIntlClientProvider>
    );

    expect(container).toContainHTML(
      '<span class="text-base-error">۲٬۰۰۰</span>'
    );
  });
});
