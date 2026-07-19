import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { OTP_GRAPHQL_URL } from "@/shared/config/env";

export const apolloClient = new ApolloClient({
	link: new HttpLink({ uri: OTP_GRAPHQL_URL }),
	cache: new InMemoryCache(),
});
