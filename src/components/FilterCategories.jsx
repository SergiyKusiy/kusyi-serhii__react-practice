import cn from 'classnames';

export const FilterCategories = ({
  categoriesFromServer,
  selectedCategories,
  setSelectedCategories,
  toggleCategory,
}) => (
  <div className="panel-block is-flex-wrap-wrap">
    <a
      href="#/"
      data-cy="AllCategories"
      className={cn('button is-success mr-6', {
        'is-outlined': selectedCategories.length > 0,
      })}
      onClick={e => {
        e.preventDefault();
        setSelectedCategories();
      }}
    >
      All
    </a>

    {categoriesFromServer.map(cat => (
      <a
        key={cat.id}
        data-cy="Category"
        className={cn('button mr-2 my-1', {
          'is-info': selectedCategories.includes(cat.id),
        })}
        href="#/"
        onClick={e => {
          e.preventDefault();
          toggleCategory(cat.id);
        }}
      >
        {cat.title}
      </a>
    ))}
  </div>
);
