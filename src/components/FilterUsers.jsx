import cn from 'classnames';

export const FilterUsers = ({
  usersFromServer,
  selectedUserId,
  setSelectedUserId,
}) => (
  <p className="panel-tabs has-text-weight-bold">
    <a
      data-cy="FilterAllUsers"
      href="#/"
      onClick={e => {
        e.preventDefault();
        setSelectedUserId(0);
      }}
      className={cn({ 'is-active': !selectedUserId })}
    >
      All
    </a>

    {usersFromServer.map(user => (
      <a
        key={user.id}
        data-cy="FilterUser"
        href="#/"
        className={cn({ 'is-active': user.id === selectedUserId })}
        onClick={e => {
          e.preventDefault();
          setSelectedUserId(user.id);
        }}
      >
        {user.name}
      </a>
    ))}
  </p>
);
