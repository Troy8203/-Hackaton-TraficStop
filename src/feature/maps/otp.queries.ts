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

export type OtpMoney = {
	amount: number;
	currency: { code: string; digits: number };
};

export type OtpFareProductUse = {
	// Shared between legs when one product covers several of them — don't sum duplicates.
	id: string;
	product: {
		id: string;
		name: string | null;
		price?: OtpMoney | null;
	};
};

export type OtpPlanPlace = {
	name: string | null;
	lat: number;
	lon: number;
	stop: { gtfsId: string; name: string } | null;
};

export type OtpLeg = {
	mode: string;
	transitLeg: boolean;
	distance: number;
	duration: number;
	startTime: number;
	endTime: number;
	from: OtpPlanPlace;
	to: OtpPlanPlace;
	route: {
		gtfsId: string;
		shortName: string | null;
		longName: string | null;
		color: string | null;
	} | null;
	// Google encoded polyline, precision 5.
	legGeometry: { points: string } | null;
	fareProducts: (OtpFareProductUse | null)[] | null;
};

export type OtpItinerary = {
	duration: number;
	startTime: number;
	endTime: number;
	walkDistance: number;
	numberOfTransfers: number;
	legs: (OtpLeg | null)[];
};

export type PlanResult = {
	plan: {
		itineraries: (OtpItinerary | null)[];
		routingErrors: { code: string; description: string }[];
	} | null;
};

export type PlanVariables = {
	fromLat: number;
	fromLon: number;
	toLat: number;
	toLon: number;
	numItineraries: number;
};

// Without date/time OTP plans for "now". walkReluctance > 1 penalizes walking
// so transit alternatives surface even when walking is time-competitive;
// searchWindow widens the departure range to collect more alternatives.
export const PLAN_QUERY: TypedDocumentNode<PlanResult, PlanVariables> = gql`
	query PlanTrip(
		$fromLat: Float!
		$fromLon: Float!
		$toLat: Float!
		$toLon: Float!
		$numItineraries: Int!
	) {
		plan(
			from: { lat: $fromLat, lon: $fromLon }
			to: { lat: $toLat, lon: $toLon }
			transportModes: [{ mode: TRANSIT }, { mode: WALK }]
			numItineraries: $numItineraries
			walkReluctance: 4.0
			searchWindow: 7200
		) {
			itineraries {
				duration
				startTime
				endTime
				walkDistance
				numberOfTransfers
				legs {
					mode
					transitLeg
					distance
					duration
					startTime
					endTime
					from {
						name
						lat
						lon
						stop {
							gtfsId
							name
						}
					}
					to {
						name
						lat
						lon
						stop {
							gtfsId
							name
						}
					}
					route {
						gtfsId
						shortName
						longName
						color
					}
					legGeometry {
						points
					}
					fareProducts {
						id
						product {
							id
							name
							... on DefaultFareProduct {
								price {
									amount
									currency {
										code
										digits
									}
								}
							}
						}
					}
				}
			}
			routingErrors {
				code
				description
			}
		}
	}
`;
