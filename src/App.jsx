/* eslint-disable jsx-a11y/accessible-emoji */
import React, { useState } from 'react';
import './App.scss';

import usersFromServer from './api/users';
import categoriesFromServer from './api/categories';
import productsFromServer from './api/products';
import { FilterUsers } from './components/FilterUsers';
import { SearchInput } from './components/SearchInput';
import { FilterCategories } from './components/FilterCategories';
import { ResetButton } from './components/ResetButton';
import { Products } from './components/Products';

const products = productsFromServer.map(product => {
  const category = categoriesFromServer.find(c => c.id === product.categoryId);

  const user = usersFromServer.find(u => u.id === category.ownerId);

  return {
    ...product,
    category,
    user,
  };
});

export const App = () => {
  const [selectedUserId, setSelectedUserId] = useState(0);
  const [query, setQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);

  const toggleCategory = id => {
    setSelectedCategories(
      pr =>
        // eslint-disable-next-line prettier/prettier
        pr.includes(id) ? pr.filter(c => c !== id) : [...pr, id],
      // eslint-disable-next-line function-paren-newline
    );
  };

  const resetFilters = () => {
    setSelectedUserId(0);
    setQuery('');
    setSelectedCategories([]);
  };

  const visibleProducts = products
    .filter(p => !selectedUserId || p.user.id === selectedUserId)
    .filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
    .filter(
      p =>
        selectedCategories.length === 0 ||
        selectedCategories.includes(p.category.id),
    );

  return (
    <div className="section">
      <div className="container">
        <h1 className="title">Product Categories</h1>

        <div className="block">
          <nav className="panel">
            <p className="panel-heading">Filters</p>

            <FilterUsers
              usersFromServer={usersFromServer}
              selectedUserId={selectedUserId}
              setSelectedUserId={setSelectedUserId}
            />

            <SearchInput
              query={query}
              setQuery={setQuery}
              onClear={() => setQuery('')}
            />

            <FilterCategories
              categoriesFromServer={categoriesFromServer}
              selectedCategories={selectedCategories}
              toggleCategory={toggleCategory}
              setSelectedCategories={() => setSelectedCategories([])}
            />

            <ResetButton resetFilters={resetFilters} />
          </nav>
        </div>

        <Products visibleProducts={visibleProducts} />
      </div>
    </div>
  );
};
