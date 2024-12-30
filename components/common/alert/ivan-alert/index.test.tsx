import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import Alert from '.';

describe('Alert', () => {
  it('renders the exact content', async () => {
    const { container, getByText } = await render(<Alert>content</Alert>);

    expect(getByText('content')).not.toBeNull();
  });

  it('renders style correctly', async () => {
    const { container, getByText } = await render(
      <Alert type="Success">content</Alert>
    );

    expect(container.firstChild).toHaveClass('bg-green-200');
  });
});
