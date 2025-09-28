import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { persistCacheSync } from 'apollo3-cache-persist';
import { MMKVWrapper } from "apollo3-cache-persist";
import storage from "../storage/MMKV";

const cache = new InMemoryCache();

persistCacheSync({
    cache,
    storage: new MMKVWrapper(storage),
})

const client = new ApolloClient({
 link: new HttpLink({
    uri: "https://beta.pokeapi.co/graphql/v1beta",
  }),
  cache,
});

export default client;
