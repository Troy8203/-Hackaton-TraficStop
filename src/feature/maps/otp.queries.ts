import { gql, type TypedDocumentNode } from "@apollo/client";

export type OtpStop = {
	gtfsId: string;
	name: string;
	lat: number;
	lon: number;
};

export type AllStopsResult = {
	stops: (OtpStop | null)[] | null;
};

export const ALL_STOPS_QUERY: TypedDocumentNode<
	AllStopsResult,
	Record<string, never>
> = gql`
	query AllStops {
		stops {
			gtfsId
			name
			lat
			lon
		}
	}
`;
