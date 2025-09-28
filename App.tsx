/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import React, { useState } from 'react';
import {
  StatusBar,
  Text,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { gql } from '@apollo/client';
import { ApolloProvider, useQuery } from '@apollo/client/react';

import client from './src/client';
import { Rectangle } from './Rectangle';

const GET_POKES = gql`
  query samplePokeAPIquery {
    gen3_species: pokemon_v2_pokemonspecies(
      limit: 200
      where: {}
      order_by: { id: asc }
    ) {
      id
      name
      order
      gender_rate
      capture_rate
      base_happiness
      is_baby
      is_legendary
      is_mythical
      hatch_counter
      has_gender_differences
      forms_switchable
    }
  }
`;

const useGetCachedPokes = () => {
  const start = Date.now();
  const { data, loading, error } = useQuery(GET_POKES, {
    fetchPolicy: 'cache-only',
  });
  console.log('Time taken to get data from cache', Date.now() - start);

  return { data, loading, error };
};

function SubComponentWithCachedData() {
  useGetCachedPokes();
  return null;
}

function ProductList() {
  const [showCachedData, setShowCachedData] = useState(false);
  // useQuery(GET_POKES, { fetchPolicy: 'network-only' });

  return (
    <>
      <Rectangle />
      <TouchableOpacity
        onPress={() => setShowCachedData(true)}
        style={{
          padding: 10,
          backgroundColor: 'lightblue',
          margin: 10,
        }}
      >
        <Text>Show Cached Data</Text>
      </TouchableOpacity>
      {showCachedData && <SubComponentWithCachedData />}
    </>
  );
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <ApolloProvider client={client}>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <ProductList />
      </SafeAreaProvider>
    </ApolloProvider>
  );
}

export default App;
