import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SortType } from '../../constants';
import SortOptions from './sort-options';

describe('SortOptions', () => {
  it('opens the list and reports the selected option', async () => {
    const user = userEvent.setup();
    const handleSortTypeChange = vi.fn();

    render(
      <SortOptions
        activeSortType={SortType.Popular}
        onSortTypeChange={handleSortTypeChange}
      />
    );

    expect(screen.getByRole('list')).not.toHaveClass('places__options--opened');

    await user.click(screen.getByRole('button', { name: SortType.Popular }));

    expect(screen.getByRole('list')).toHaveClass('places__options--opened');

    await user.click(screen.getByText('Price: low to high'));

    expect(handleSortTypeChange).toHaveBeenCalledWith(SortType.PriceLowToHigh);
    expect(screen.getByRole('list')).not.toHaveClass('places__options--opened');
  });
});
