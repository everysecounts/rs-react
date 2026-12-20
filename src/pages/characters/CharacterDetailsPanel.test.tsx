import { fireEvent, render, screen } from '@testing-library/react';
import { CharacterDetailsPanel } from './CharacterDetailsPanel';

describe('CharacterDetailsPanel', () => {
  it('shows a loading indicator while character details are loading', () => {
    render(<CharacterDetailsPanel isLoading outlet={null} onClose={vi.fn()} />);

    expect(screen.getByText('Loading characters...')).toBeInTheDocument();
  });

  it('renders the nested route content when loading is complete', () => {
    render(
      <CharacterDetailsPanel isLoading={false} outlet={<h2>Rick Sanchez</h2>} onClose={vi.fn()} />,
    );

    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
  });

  it('calls the close handler when the backdrop control is activated', () => {
    const onClose = vi.fn();
    render(<CharacterDetailsPanel isLoading={false} outlet={null} onClose={onClose} />);

    fireEvent.click(screen.getByLabelText('Close character details'));

    expect(onClose).toHaveBeenCalledOnce();
  });
});
