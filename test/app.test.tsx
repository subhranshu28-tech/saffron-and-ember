import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../src/App';

describe('Saffron & Ember landing page', () => {
  it('renders all five key sections', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('cooked over fire');
    expect(screen.getByRole('heading', { name: /Dishes worth/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Loved by Bengaluru/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /A table waiting/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Your table is/i })).toBeInTheDocument();
  });

  it('filters dishes by category', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Desserts & sips' }));
    expect(screen.getByText('Jaggery Caramel Kulfi')).toBeInTheDocument();
    expect(screen.queryByText('Patiala Samosas')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'All dishes' }));
    expect(screen.getByText('Patiala Samosas')).toBeInTheDocument();
  });

  it('adds dishes to an order, switches to delivery and builds a WhatsApp link', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Add Smoked Butter Chicken to order' }));
    const headerOrder = screen.getByRole('button', { name: 'View your order, 1 item' });
    expect(headerOrder).toBeInTheDocument();

    await user.click(headerOrder);
    const drawer = screen.getByRole('dialog', { name: 'Your order' });
    const line = within(drawer).getByRole('listitem');
    expect(within(line).getByText('Smoked Butter Chicken')).toBeInTheDocument();
    expect(within(line).getByText('₹645')).toBeInTheDocument();

    await user.click(within(drawer).getByRole('button', { name: 'Delivery' }));
    expect(within(drawer).getByText('₹705')).toBeInTheDocument();

    const orderLink = within(drawer).getByRole('link', { name: /Place order on WhatsApp/i });
    const href = orderLink.getAttribute('href') ?? '';
    expect(href).toContain('https://wa.me/918047182200?text=');
    expect(decodeURIComponent(href)).toContain('1 × Smoked Butter Chicken');

    await user.click(within(drawer).getByRole('button', { name: 'Remove Smoked Butter Chicken from order' }));
    expect(within(drawer).getByText('Your order is empty')).toBeInTheDocument();
  });

  it('validates and prepares a WhatsApp table request', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole('button', { name: 'Book a table' })[0]);
    const dialog = screen.getByRole('dialog', { name: 'Book a table' });

    await user.click(within(dialog).getByRole('button', { name: 'Prepare booking request' }));
    expect(within(dialog).getByText('Please tell us who the table is for.')).toBeInTheDocument();
    expect(within(dialog).getByText('Enter a valid phone number, e.g. +91 98450 12345.')).toBeInTheDocument();

    await user.type(within(dialog).getByLabelText('Your name'), 'Ananya Rao');
    await user.type(within(dialog).getByLabelText('Phone / WhatsApp'), '+91 98450 12345');
    await user.click(within(dialog).getByRole('button', { name: 'Prepare booking request' }));

    expect(screen.getByRole('heading', { name: /Your table request is ready, Ananya/i })).toBeInTheDocument();
    const bookingLink = screen.getByRole('link', { name: /Send request on WhatsApp/i });
    expect(decodeURIComponent(bookingLink.getAttribute('href') ?? '')).toContain('Name: Ananya Rao');
  });
});
