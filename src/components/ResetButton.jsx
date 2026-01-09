export const ResetButton = ({ resetFilters }) => (
  <div className="panel-block">
    <a
      data-cy="ResetAllButton"
      href="#/"
      className="button is-link is-outlined is-fullwidth"
      onClick={e => {
        e.preventDefault();
        resetFilters();
      }}
    >
      Reset all filters
    </a>
  </div>
);
