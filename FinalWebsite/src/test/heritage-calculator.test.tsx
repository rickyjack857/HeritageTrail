import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { VisitBillingCalculator } from '@/components/VisitBillingCalculator';

afterEach(cleanup);

const QUANTITIES: [string, string][] = [
  ['Quantity for Adult Heritage Pass', '2'],
  ['Quantity for Student Heritage Pass', '1'],
  ['Quantity for Local Guide Service', '1'],
  ['Quantity for Audio Guide Service', '2'],
];

function fillQuantities(pairs: [string, string][]) {
  for (const [name, value] of pairs) {
    fireEvent.change(screen.getByRole('spinbutton', { name }), { target: { value } });
  }
}

it('hides every amount until Calculate Bill is pressed', () => {
  render(<VisitBillingCalculator />);
  fillQuantities(QUANTITIES);

  const summary = screen.getByRole('heading', { name: 'Billing Summary' }).parentElement;
  if (!summary) throw new Error('Missing billing summary');

  expect(within(summary).queryByText('₹510.00')).not.toBeInTheDocument();
  expect(within(summary).queryByText('₹91.80')).not.toBeInTheDocument();
  expect(within(summary).queryByText('₹601.80')).not.toBeInTheDocument();
  expect(within(summary).getByText(/Amount hidden/i)).toBeInTheDocument();
  expect(screen.getAllByText('—')).toHaveLength(4);
});

it('calculates the uploaded pass bill after quantity entry and Calculate Bill', () => {
  render(<VisitBillingCalculator />);
  fillQuantities(QUANTITIES);
  fireEvent.click(screen.getByRole('button', { name: 'Calculate Bill' }));

  const summary = screen.getByRole('heading', { name: 'Billing Summary' }).parentElement;
  if (!summary) throw new Error('Missing billing summary');

  expect(within(summary).getByText('₹510.00')).toBeInTheDocument();
  expect(within(summary).getByText('₹91.80')).toBeInTheDocument();
  expect(within(summary).getByText('₹601.80')).toBeInTheDocument();
  expect(screen.getByText('₹50.00')).toBeInTheDocument();
  expect(screen.getByText('₹60.00')).toBeInTheDocument();
});

it('shows amounts with Indian digit grouping after Calculate Bill', () => {
  render(<VisitBillingCalculator />);
  fillQuantities([['Quantity for Local Guide Service', '590']]);
  fireEvent.click(screen.getByRole('button', { name: 'Calculate Bill' }));

  const summary = screen.getByRole('heading', { name: 'Billing Summary' }).parentElement;
  if (!summary) throw new Error('Missing billing summary');

  expect(within(summary).getByText('₹1,18,000.00')).toBeInTheDocument();
  expect(within(summary).getByText('₹21,240.00')).toBeInTheDocument();
  expect(within(summary).getByText('₹1,39,240.00')).toBeInTheDocument();
});

it('hides the amounts again when a quantity changes after calculating', () => {
  render(<VisitBillingCalculator />);
  fillQuantities(QUANTITIES);
  fireEvent.click(screen.getByRole('button', { name: 'Calculate Bill' }));
  fireEvent.change(screen.getByRole('spinbutton', { name: 'Quantity for Adult Heritage Pass' }), {
    target: { value: '3' },
  });

  const summary = screen.getByRole('heading', { name: 'Billing Summary' }).parentElement;
  if (!summary) throw new Error('Missing billing summary');

  expect(within(summary).queryByText('₹601.80')).not.toBeInTheDocument();
  expect(within(summary).getByText(/Amount hidden/i)).toBeInTheDocument();
});

it('clears quantities and hides the amounts on Clear', () => {
  render(<VisitBillingCalculator />);
  fillQuantities(QUANTITIES);
  fireEvent.click(screen.getByRole('button', { name: 'Calculate Bill' }));
  fireEvent.click(screen.getByRole('button', { name: 'Clear' }));

  expect(screen.getByRole('spinbutton', { name: 'Quantity for Adult Heritage Pass' })).toHaveValue(0);
  expect(screen.getByRole('heading', { name: 'Billing Summary' }).parentElement?.textContent).toMatch(
    /Amount hidden/i,
  );
});
