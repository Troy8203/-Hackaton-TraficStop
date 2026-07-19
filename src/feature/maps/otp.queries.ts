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

export type OtpCoordinate = {
	lat: number;
	lon: number;
};

export type OtpPattern = {
	geometry: (OtpCoordinate | null)[] | null;
};

export type OtpRoute = {
	gtfsId: string;
	shortName: string | null;
	longName: string | null;
	color: string | null;
	mode: string | null;
	patterns: (OtpPattern | null)[] | null;
};

export type AllRoutesGeometryResult = {
	routes: (OtpRoute | null)[] | null;
};

export const ALL_ROUTES_GEOMETRY_QUERY: TypedDocumentNode<
	AllRoutesGeometryResult,
	Record<string, never>
> = gql`
	query AllRoutesGeometry {
		routes {
			gtfsId
			shortName
			longName
			color
			mode
			patterns {
				geometry {
					lat
					lon
				}
			}
		}
	}
`;
