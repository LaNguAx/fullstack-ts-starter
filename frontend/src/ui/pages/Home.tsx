import { Button } from '@/shadcn/components/ui/button';
import { SlidingNumber } from '@/shadcn/registeries/animate-ui/primitives/texts/sliding-number';
// import { useSockets } from '@/sockets/useSockets';
// import { useSocketStatuses } from '@/sockets/useSocketStatuses';
import { useLazyGetPokemonByNameQuery } from '@/store/apis/pokemon.api';
import { useLazyListUsersQuery } from '@/store/apis/users.api';
import { useAppSelector } from '@/store/hooks';
import { useState } from 'react';
import { Link } from 'react-router';

export function Home() {
  const name = useAppSelector((store) => store.user.name);

  const [search, setSearch] = useState('');

  const [getPokemon, { data, isLoading, error }] = useLazyGetPokemonByNameQuery();
  const [getUsers, { data: users, isLoading: isLoadingUsers, error: usersError }] =
    useLazyListUsersQuery();

  function onFindPokemon() {
    void getPokemon(search);
  }

  function onGetUsers() {
    void getUsers();
  }

  return (
    <div>
      Hello from Home {name}
      <input
        className="rounded-md border-2 border-gray-300 p-2"
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <SlidingNumber number={99999} />
      <Button variant="outline" disabled={isLoading} onClick={onFindPokemon}>
        Find Pokemon
      </Button>
      {isLoading && <div>Loading...</div>}
      {error && <div>Error: {JSON.stringify(error, null, 2)}</div>}
      <div>{JSON.stringify(data, null, 2)}</div>
      <Button variant="outline" disabled={isLoadingUsers} onClick={onGetUsers}>
        Get All Users
      </Button>
      {isLoadingUsers && <div>Loading users...</div>}
      {usersError && <div>Error: {JSON.stringify(usersError, null, 2)}</div>}
      {users && (
        <ul>
          {users.map((user) => (
            <li key={user._id}>
              {user.name} — {user.email}
            </li>
          ))}
        </ul>
      )}
      <Link to="/not-found">Not Found</Link>
    </div>
  );
}
