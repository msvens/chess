import type { DatePickerLabels, SelectLabels } from '@msvens/mellow-ui';
import type { Language } from '$lib/i18n';

export interface Translations {
	navbar: {
		navigation: {
			upcomingEvents: string;
			today: string;
			calendar: string;
			results: string;
			players: string;
			organizations: string;
			guide: string;
			junior: string;
		};
		language: {
			english: string;
			swedish: string;
		};
		more: string;
		darkMode: string;
		lightMode: string;
		/** Accessible name of the phone menu's button. */
		menu: string;
		/** Accessible name of the site bar. */
		label: string;
	};
	footer: {
		projectInfo: {
			title: string;
			subtitle: string;
		};
		navigation: {
			about: string;
			contact: string;
			changelog: string;
		};
		/** Accessible name of the footer's links as a group. */
		label: string;
		external: {
			poweredBy: string;
		};
	};
	home: {
		hero: {
			title: string;
			titleHighlight: string;
			subtitle: string;
		};
		cards: {
			upcomingEvents: {
				title: string;
				description: string;
				link: string;
			};
			calendar: {
				title: string;
				description: string;
				link: string;
			};
			results: {
				title: string;
				description: string;
				link: string;
			};
			players: {
				title: string;
				description: string;
				link: string;
			};
			organizations: {
				title: string;
				description: string;
				link: string;
			};
		};
		about: {
			title: string;
			paragraph1: string;
			paragraph2: string;
		};
		partners: {
			collaborationLabel: string;
			usingLabel: string;
		};
	};
	common: {
		eloLabels: {
			standard: string;
			rapid: string;
			blitz: string;
			lask: string;
			ratingHistory: string;
			loadingHistory: string;
			eloChange: string;
			performanceRating: string;
			/** Beside a performance that rests on a single rated game. */
			performanceOneGame: string;
			/** Beside a performance that rests on a few rated games; `{count}`. */
			performanceGames: string;
			rapidEloChange: string;
			blitzEloChange: string;
			/** The player has no rated months in the chosen range. */
			noHistory: string;
			/** The rating-history request failed. */
			historyError: string;
		};
		actions: {
			search: string;
			clear: string;
		};
		/** Texts of the date and month pickers. */
		datePicker: {
			placeholder: string;
			previousMonth: string;
			nextMonth: string;
			previousYear: string;
			nextYear: string;
		};
		filters: {
			all: string;
		};
		labels: {
			date: string;
		};
		states: {
			loading: string;
		};
	};
	components: {
		districtFilter: {
			loading: string;
			district: string;
			all: string;
			allDistricts: string;
			showAll: string;
			other: string;
			tournamentsWithoutDistrict: string;
		};
		playerHistory: {
			teamTournamentHistory: string;
			opponentStatistics: string;
		};
		tournamentCategoryFilter: {
			label: string;
			all: string;
			team: string;
			individual: string;
		};
		tournamentTypeFilter: {
			label: string;
			all: string;
			allsvenskan: string;
			individual: string;
			smTree: string;
			schoolSm: string;
			svenskaCupen: string;
			grandPrix: string;
			yes2chess: string;
			schackfyran: string;
		};
		tournamentStateFilter: {
			label: string;
			all: string;
			registration: string;
			started: string;
			finished: string;
		};
		tournamentSearch: {
			/** Validation and failure messages for the results search. */
			missingDates: string;
			missingText: string;
			loadFailed: string;
			searchFailed: string;
			/** The group search hit its cap, so the list is cut off. */
			searchTruncated: string;
			/** The group box got something that is neither an id nor a resultat/member.schack.se link. */
			invalidGroup: string;
			/** `{id}`: the group id that does not exist. */
			groupNotFound: string;
			groupLookupFailed: string;
		};
		textDisplay: {
			/** Accessible name for the show-more control on clamped text. */
			expand: string;
			collapse: string;
		};
		selectableList: {
			/** Trigger text when nothing is selected. */
			selectPlaceholder: string;
			/** Placeholder in the filter input of a searchable list. */
			filterPlaceholder: string;
			/** Shown when the filter matches nothing. */
			noResults: string;
			/** Match count under a filtered list. `{shown}` and `{total}` are substituted. */
			resultCount: string;
		};
	};
	/** A page or an ID that doesn't exist, and the error page. */
	notFound: {
		title: string;
		message: string;
		home: string;
		/** The error page for anything but a 404. */
		errorTitle: string;
		errorMessage: string;
		tournament: string;
		group: string;
		playerInGroup: string;
		toTournament: string;
		toOrganizations: string;
		toPlayers: string;
	};
	/**
	 * Descriptions for search results, and titles where a page has no heading to
	 * reuse. Templates take the names a page has loaded, e.g. `{tournament}`.
	 */
	seo: {
		home: string;
		about: string;
		calculator: string;
		/** A group whose name repeats its tournament's, or a one-group tournament. */
		tournament: string;
		/** `{group}` in `{tournament}`. */
		group: string;
		playerInGroup: string;
		team: string;
		performance: string;
		player: string;
		club: string;
		district: string;
	};
	pages: {
		contact: {
			title: string;
			subtitle: string;
			form: {
				email: string;
				emailPlaceholder: string;
				message: string;
				messagePlaceholder: string;
				submit: string;
				sending: string;
				success: string;
				error: string;
			};
			/** Shown instead of the form when no endpoint is configured. */
			underConstruction: string;
		};
		changelog: {
			title: string;
			subtitle: string;
			unreleased: string;
		};
		events: {
			title: string;
			subtitle: string;
			placeholder: string;
		};
		today: {
			title: string;
			subtitle: string;
			loadError: string;
			empty: string;
		};
		calendar: {
			title: string;
			subtitle: string;
			loadError: string;
			tournamentList: {
				tournament: string;
				organizer: string;
				start: string;
				end: string;
				lastUpdated: string;
				loading: string;
				noTournaments: string;
			};
			tabs: {
				list: string;
				calendar: string;
				map: string;
			};
			/** Accessible name of the tab strip. */
			tabsLabel: string;
			views: {
				day: string;
				week: string;
				month: string;
			};
			map: {
				loading: string;
				empty: string;
				unmapped: string;
				unmappedHint: string;
				cityNote: string;
				attribution: string;
			};
			colors: string;
			nav: {
				today: string;
				prev: string;
				next: string;
				earliest: string;
				latest: string;
			};
			moreEvents: string;
			/** Tooltip on a marker on a tournament's start day. */
			markerStart: string;
			/** Tooltip on a marker on a tournament's end day. */
			markerEnd: string;
			reversedDates: string;
			viewLabel: string;
			/** Names the game-days / tournament-dates control. */
			dayModeLabel: string;
			dayModes: {
				played: string;
				dates: string;
			};
			dayEvents: string;
			/** A day with nothing on it, in the day view and below the agenda picker. */
			emptyDay: string;
			/** Folds a tournament's groups away on a day with many playing. */
			groupsPlaying: string;
			continues: string;
			dayDetails: {
				organizer: string;
				city: string;
				type: string;
				dateRange: string;
				viewResults: string;
				/** Beside a tournament on its start-marker date. */
				startsToday: string;
				/** Beside a tournament on its end date, in tournament-dates mode. */
				endsToday: string;
			};
		};
		results: {
			title: string;
			subtitle: string;
			placeholder: string;
			wideRangeLoading: string;
			filters: {
				dateRange: {
					title: string;
					startDate: string;
					endDate: string;
					searchButton: string;
					clearButton: string;
				};
				textSearch: {
					title: string;
					placeholder: string;
					searchButton: string;
					clearButton: string;
					betaNotice: string;
				};
				/** Opens one group by its SSF id, or a resultat.schack.se link to it. */
				groupLookup: {
					placeholder: string;
					openButton: string;
				};
			};
			tournamentList: {
				tournament: string;
				organizer: string;
				start: string;
				end: string;
				lastUpdated: string;
				loading: string;
				noTournaments: string;
			};
		};
		players: {
			title: string;
			subtitle: string;
			search: {
				byName: string;
				byMemberId: string;
				byFideId: string;
				searchButton: string;
				clearButton: string;
				noResults: string;
				nameSearchHint: string;
				nameSearchHelper: string;
				playerNotFound: string;
				searchPlaceholder: string;
				memberIdPlaceholder: string;
				fideIdPlaceholder: string;
				namePlaceholder: string;
			};
			recentPlayers: string;
		};
		playerDetail: {
			loading: string;
			error: string;
			notFound: string;
			backButton: string;
			/** The month's games valued in rating points, shown above the rating chart. */
			monthlyEstimate: {
				/** The closed line under the chart; `{month}` is the month's name. */
				title: string;
				loading: string;
				/** Opened, but no rated game this month counts. */
				empty: string;
				error: string;
				/** A group's result; `{score}` of `{games}`. */
				scoreOf: string;
				/** Under the lines: why this is not the rating yet. */
				note: string;
			};
			playerInfo: {
				title: string;
				memberId: string;
				firstName: string;
				lastName: string;
				club: string;
				/** Stand-in when a club id has no name attached. `{id}` is substituted. */
				clubFallback: string;
			};
			eloRating: {
				title: string;
				standardRating: string;
				rapidRating: string;
				blitzRating: string;
				fideTitle: string;
				date: string;
				kFactor: string;
				noData: string;
			};
			laskRating: {
				title: string;
				rating: string;
				date: string;
				noData: string;
			};
			additionalInfo: {
				title: string;
				fideId: string;
				birthDate: string;
				birthYear: string;
			};
			tournamentHistory: {
				title: string;
				loading: string;
				/** `{done}` and `{total}`: tournaments fetched so far. */
				loadingProgress: string;
				error: string;
				noTournaments: string;
				/** The time-control filter left nothing to show. */
				noTournamentsOfType: string;
				place: string;
				points: string;
				outcome: string;
				registered: string;
			};
			tabs: {
				individual: string;
				team: string;
				opponents: string;
			};
			/** Accessible name of the tab strip. */
			tabsLabel: string;
			/** Shared by the Opponents tab (per game) and the tournament tabs (per group). */
			timeControl: {
				label: string;
				all: string;
				standard: string;
				rapid: string;
				blitz: string;
				mixed: string;
				unrated: string;
			};
			viewFullProfile: string;
			opponentsTab: {
				title: string;
				charts: {
					all: string;
					white: string;
					black: string;
					noGames: string;
				};
				table: {
					white: string;
					black: string;
					result: string;
					tournament: string;
					retrieving: string;
					unknown: string;
				};
				stats: {
					wins: string;
					draws: string;
					losses: string;
				};
				loading: string;
				noOpponents: string;
				ratingNote: string;
			};
			matches: string;
			total: string;
			noMatchesFound: string;
			loadingMatches: string;
			of: string;
			/** The member id in the URL is not a number. */
		};
		tournamentResults: {
			loading: string;
			error: string;
			notFound: string;
			groups: string;
			/** Heading over the class selector, beside the group selector. */
			classes: string;
			/** Stand-in for a class the API named with nothing but an id. `{id}` is substituted. */
			classFallback: string;
			finalResults: string;
			ongoingResults: string;
			statusOngoing: string;
			statusFinished: string;
			bye: string;
			/** A game awarded without play. */
			walkover: string;
			/** Stand-in when a player id resolves to nobody we can name. */
			unknownPlayer: string;
			/** The tournament resolved, but has no groups to show results for. */
			noGroups: string;
			errors: {
				tournamentFetchFailed: string;
				resultsLoadFailed: string;
			};
			/** Standalone label for a postponed game (it has no score). */
			postponed: string;
			/** Suffix for an adjudicated result, e.g. "0 - 0 avbruten". */
			adjudicated: string;
			externalNotice: {
				individuallyPairedTeam: { prefix: string; linkLabel: string; suffix: string };
				series: { prefix: string; linkLabel: string; suffix: string };
			};
			finalResultsTable: {
				pos: string;
				name: string;
				club: string;
				ranking: string;
				gp: string;
				won: string;
				draw: string;
				lost: string;
				points: string;
				qp: string;
				noResults: string;
				loadingResults: string;
			};
			teamFinalResultsTable: {
				pos: string;
				team: string;
				sp: string;
				won: string;
				draw: string;
				lost: string;
				pp: string;
				mp: string;
				noResults: string;
				loadingResults: string;
			};
			roundByRound: {
				title: string;
				white: string;
				black: string;
				table: string;
				elo: string;
				result: string;
				noResults: string;
				round: string;
				/** Accessible name of the strip of round tabs. */
				rounds: string;
				/** Shown when a round has no games involving the filtered players. */
				noFilteredResults: string;
			};
			standingsPlayback: {
				toggleLabel: string;
				titleTemplate: string;
				estimatedBadge: string;
				/** Green badge label for a round whose ordering is verified against the official result. */
				verifiedBadge: string;
				verifiedNote: string;
				qpHeader: string;
				/** Shown when secondaryBasis === 'reproduced' (reverse-engineered official method). */
				noteReproduced: string;
				/** Shown when secondaryBasis === 'indicative' (rough generic stand-in). */
				noteIndicative: string;
				loadError: string;
				prevRound: string;
				nextRound: string;
			};
			womenFilter: {
				/** Toggle label; the group's number of women is appended in the UI. */
				toggleLabel: string;
			};
			/** Badge on a group whose games aren't rated, where Elo is left out. */
			unratedGroup: {
				badge: string;
				tooltip: string;
			};
			/** Side prizes attached to a group (rating bands, age classes, women). */
			prizeCategories: {
				ratingPrizes: string;
				agePrizes: string;
				womenPrizes: string;
				/** Key keeps the SDK's `senior` name; the value is the federation's word. */
				seniorPrizes: string;
				/** Clear-selection entry in each dropdown. */
				all: string;
			};
			/** The QR code that points phones at the group page, for a screen in the playing hall. */
			qrCode: {
				show: string;
				hide: string;
				label: string;
			};
			print: {
				standings: string;
				rank: string;
				name: string;
				points: string;
				tiebreak: string;
				team: string;
				matchPoints: string;
				boardPoints: string;
				home: string;
				away: string;
				noPairings: string;
				noStandings: string;
				printSaveAsPdf: string;
				printAction: string;
				allGroups: string;
				printThisGroup: string;
				back: string;
				fontSize: string;
				small: string;
				medium: string;
				large: string;
				autoFit: string;
				/** The toolbar toggle that adds a QR code sheet after each group's standings. */
				qrSheet: string;
				/** The line under the code on that sheet. */
				qrScan: string;
			};
			teamRoundResults: {
				board: string;
				homeTeam: string;
				awayTeam: string;
				elo: string;
				result: string;
			};
			tournamentStatus: {
				hasNotStarted: string;
				groupStarts: string;
				noResultsAvailable: string;
				groupCancelled: string;
				resultsComing: string;
			};
			registrationTable: {
				title: string;
				pos: string;
				name: string;
				club: string;
				rating: string;
				noRegistrations: string;
				loadingRegistrations: string;
			};
			liveUpdates: {
				label: string;
				lastUpdated: string;
				refresh: string;
			};
			teamDetailPage: {
				backToStandings: string;
				/** The `{contenderId}-{teamNumber}` route segment could not be read. */
				/** The segment parsed, but no team in this group matches it. */
				teamNotFound: string;
				matchesPlayed: string;
				winDrawLoss: string;
				boardPoints: string;
				matchPoints: string;
				noMatches: string;
				position: string;
				teamAvgRating: string;
				opponentAvgRating: string;
			};
			/**
			 * The tournament-wide performance list, resultat.schack.se's
			 * "Individuella resultat". Column headers reuse `finalResultsTable`.
			 */
			individualPerformance: {
				/** The link to the list from a group page. */
				link: string;
				title: string;
				backToResults: string;
				/** `{done}` and `{total}`: historical ratings fetched so far. */
				loadingRatings: string;
				/** Team and Schackfyran-only tournaments have no list. */
				notAvailable: string;
				performance: string;
				/** Under the list: why some rows have no performance; `{count}`. */
				minGamesNote: string;
				noResults: string;
			};
		};
		elo: {
			navigation: {
				basics: string;
				formula: string;
				finePrint: string;
				calculator: string;
			};
			/** Only the headings — the three explanation pages are prose components per language. */
			basics: { title: string; subtitle: string };
			calculation: { title: string; subtitle: string };
			finePrint: { title: string; subtitle: string };
			expectedScoreWidget: {
				title: string;
				yourRating: string;
				opponentRating: string;
				yourExpected: string;
				opponentExpected: string;
				ratingDifference: string;
				points: string;
				capped: string;
			};
			calculator: {
				title: string;
				player1: string;
				player2: string;
				rating: string;
				eloType: string;
				standard: string;
				rapid: string;
				blitz: string;
				result: string;
				player1Wins: string;
				draw: string;
				player2Wins: string;
				kFactor: string;
				auto: string;
				manual: string;
				expectedScore: string;
				ratingChange: string;
				newRating: string;
				inputMode: string;
				manualInput: string;
				ssfSearch: string;
				ssfId: string;
				fideId: string;
				fideSearch: string;
				topPlayers: string;
				search: string;
				enterRating: string;
				enterSsfId: string;
				enterFideId: string;
				lookingUp: string;
				playerNotFound: string;
				selectTopPlayer: string;
				loadingTopPlayers: string;
				/** Label of the top-list selector, and its four FIDE lists. */
				topList: string;
				topListOpen: string;
				topListWomen: string;
				topListJuniors: string;
				topListGirls: string;
				noOfficialRating: string;
				removeCap: string;
				/** Shown over the results when the cap is off and would have applied; `{difference}`. */
				uncappedNote: string;
				performanceRating: string;
				autoHint: string;
				/** Suffix on the K line when the K came from an SSF or FIDE profile. */
				fromProfile: string;
			};
		};
		junior: {
			title: string;
			subtitle: string;
			officialPageLink: string;
			navigation: {
				stockholmsJgp: string;
			};
			tabs: {
				open: string;
				girls: string;
			};
			/** Accessible name of the tab strip. */
			tabsLabel: string;
			/** Accessible name of the strip of age classes. */
			ageTabsLabel: string;
			loading: string;
			error: string;
			noData: string;
			/** Precedes the date the official standings were last updated. */
			lastUpdated: string;
			tournamentsHeading: string;
			/** Explains the Elo column's short heading. */
			eloNote: string;
			/** Names the Elo / birth-year switch for screen readers. */
			infoColumn: string;
			/** The switch's options: plain, since the column heading and note say which Elo. */
			infoOptions: {
				elo: string;
				born: string;
			};
			table: {
				pos: string;
				name: string;
				elo: string;
				born: string;
				club: string;
				total: string;
			};
		};
		guide: {
			navigation: {
				formats: string;
			};
			formats: {
				title: string;
				subtitle: string;
			};
		};
		organizations: {
			title: string;
			subtitle: string;
			districtLabel: string;
			clubLabel: string;
			allDistricts: string;
			allClubs: string;
			selectDistrict: string;
			selectClub: string;
			clubsCount: string;
			street: string;
			zipcode: string;
			city: string;
			email: string;
			website: string;
			schoolClub: string;
			includeSchoolClubs: string;
			yes: string;
			no: string;
			loading: string;
			/** Shown when the id in the URL matches no club/district. */
			clubNotFound: string;
			districtNotFound: string;
			ratingList: {
				title: string;
				dateLabel: string;
				ratingTypeLabel: string;
				memberTypeLabel: string;
				standard: string;
				rapid: string;
				blitz: string;
				memberTypes: {
					all: string;
					women: string;
					juniors: string;
					cadets: string;
					minors: string;
					kids: string;
					veterans: string;
					y2cElementary: string;
					y2cGrade5: string;
					y2cGrade6: string;
					y2cMiddleSchool: string;
				};
				tableHeaders: {
					rank: string;
					title: string;
					firstName: string;
					lastName: string;
					rating: string;
				};
				loading: string;
				noPlayers: string;
				loadFailed: string;
				retry: string;
			};
			ssf: {
				title: string;
				subtitle: string;
				description: string;
			};
			districts: {
				title: string;
				subtitle: string;
				selectDistrict: string;
			};
			clubs: {
				title: string;
				subtitle: string;
				searchPlaceholder: string;
				browseByDistrict: string;
				activeClubs: string;
				district: string;
			};
			navigation: {
				ssfRanking: string;
				districts: string;
				clubs: string;
				searchClubs: string;
			};
			tabs: {
				clubs: string;
				map: string;
				districts: string;
				ssf: string;
			};
			/** Accessible name of the tab strip. */
			tabsLabel: string;
			map: {
				loading: string;
				empty: string;
				unmapped: string;
				unmappedHint: string;
				streetNote: string;
				attribution: string;
			};
			pagination: {
				showing: string;
				of: string;
				players: string;
				pages: string;
				previous: string;
				next: string;
			};
		};
	};
}

const translations: Record<Language, Translations> = {
	en: {
		navbar: {
			navigation: {
				upcomingEvents: 'Upcoming Events',
				today: 'Today',
				calendar: 'Calendar',
				results: 'Results',
				players: 'Players',
				organizations: 'Clubs & Districts',
				guide: 'Guide',
				junior: 'Junior'
			},
			language: {
				english: 'English',
				swedish: 'Svenska'
			},
			more: 'More',
			darkMode: 'Dark Mode',
			lightMode: 'Light Mode',
			menu: 'Menu',
			label: 'Main navigation'
		},
		footer: {
			projectInfo: {
				title: 'msvens chess',
				subtitle: 'Modernizing chess tournament discovery in Sweden'
			},
			navigation: {
				about: 'About',
				contact: 'Contact',
				changelog: 'Changelog'
			},
			label: 'Site links',
			external: {
				poweredBy: 'Powered by'
			}
		},
		home: {
			hero: {
				title: 'Welcome to',
				titleHighlight: 'msvens chess',
				subtitle:
					'Discover upcoming tournaments, view results, and stay connected with the chess community in Sweden.'
			},
			cards: {
				upcomingEvents: {
					title: 'Upcoming Events',
					description: 'Find the latest tournaments and events happening in Sweden.',
					link: 'Browse Events'
				},
				calendar: {
					title: 'Tournament Calendar',
					description: 'View the full calendar of chess events and tournaments.',
					link: 'View Calendar'
				},
				results: {
					title: 'Tournament Results',
					description: 'Check the latest results and standings.',
					link: 'View Results'
				},
				players: {
					title: 'Players',
					description: 'Search and explore chess players, their ratings, and tournament history.',
					link: 'Browse Players'
				},
				organizations: {
					title: 'Clubs & Districts',
					description: 'Browse chess clubs and districts in Sweden.',
					link: 'Browse Organizations'
				}
			},
			about: {
				title: 'About msvens chess',
				paragraph1:
					"This modern chess portal complements the existing Svenska Schackförbundet website, focusing specifically on tournament discovery and management. We're building a user-friendly interface that makes it easy for chess players of all levels to find and participate in chess events across Sweden.",
				paragraph2:
					"Whether you're a beginner looking for your first tournament or an experienced player tracking results, msvens chess provides the tools you need to stay connected with the chess community."
			},
			partners: {
				collaborationLabel: 'Fetching data from',
				usingLabel: 'And'
			}
		},
		common: {
			eloLabels: {
				standard: 'Elo',
				rapid: 'Rapid Elo',
				blitz: 'Blitz Elo',
				lask: 'LASK',
				ratingHistory: 'Rating History',
				loadingHistory: 'Loading history...',
				eloChange: 'Elo +/-',
				performanceRating: 'Performance Rating',
				performanceOneGame: '1 game',
				performanceGames: '{count} games',
				rapidEloChange: 'Rapid Elo +/-',
				blitzEloChange: 'Blitz Elo +/-',
				noHistory: 'No rating history available',
				historyError: 'Failed to load rating history'
			},
			actions: {
				search: 'Search',
				clear: 'Clear'
			},
			datePicker: {
				placeholder: 'Choose a date',
				previousMonth: 'Previous month',
				nextMonth: 'Next month',
				previousYear: 'Previous year',
				nextYear: 'Next year'
			},
			filters: {
				all: 'All'
			},
			labels: {
				date: 'Date'
			},
			states: {
				loading: 'Loading...'
			}
		},
		components: {
			districtFilter: {
				loading: 'Loading organizations...',
				district: 'District',
				all: 'All',
				allDistricts: 'All Districts',
				showAll: 'Show all',
				other: 'Other',
				tournamentsWithoutDistrict: 'Tournaments without district'
			},
			playerHistory: {
				teamTournamentHistory: 'Team tournament history coming soon',
				opponentStatistics: 'Opponent statistics coming soon'
			},
			tournamentCategoryFilter: {
				label: 'Category',
				all: 'All',
				team: 'Team',
				individual: 'Individual'
			},
			tournamentTypeFilter: {
				label: 'Type',
				all: 'All',
				allsvenskan: 'Allsvenskan',
				individual: 'Individual',
				smTree: 'SM-Trean',
				schoolSm: 'Skol-SM',
				svenskaCupen: 'Svenska Cupen',
				grandPrix: 'Grand Prix',
				yes2chess: 'Yes2Chess',
				schackfyran: 'Schackfyran'
			},
			tournamentStateFilter: {
				label: 'Status',
				all: 'All',
				registration: 'Registration',
				started: 'In Progress',
				finished: 'Finished'
			},
			tournamentSearch: {
				missingDates: 'Please select both a start and an end date',
				missingText: 'Please enter a search term',
				loadFailed: 'Could not load tournaments',
				searchFailed: 'Could not search tournaments',
				searchTruncated:
					'We hit the maximum number of search results. You need to be more specific if you didn’t find your tournament.',
				invalidGroup: 'Enter a group id or a link to a schack.se page',
				groupNotFound: 'No group with id {id}',
				groupLookupFailed: 'Could not look up the group'
			},
			textDisplay: {
				expand: 'Show more',
				collapse: 'Show less'
			},
			selectableList: {
				selectPlaceholder: 'Select...',
				filterPlaceholder: 'Type to filter...',
				noResults: 'No results found',
				resultCount: '{shown} of {total}'
			}
		},
		notFound: {
			title: "We couldn't find the page",
			message: "The page you're looking for doesn't exist or may have moved.",
			home: 'Go to the home page',
			errorTitle: 'Something went wrong',
			errorMessage: 'Something went wrong showing this page. Try again, or go to the home page.',
			tournament: 'Tournament not found',
			group: 'This tournament has no such group',
			playerInGroup: "This player isn't in this group",
			toTournament: 'Go to the tournament',
			toOrganizations: 'Go to organizations',
			toPlayers: 'Search for players'
		},
		seo: {
			home: 'Swedish chess in one place: tournament calendar, live and historical results, player ratings and Elo tools.',
			about: 'About msvens chess: who is behind the site, the data it uses and how it is built.',
			calculator:
				'Calculate Elo rating changes the way FIDE does, for one game or a whole tournament.',
			tournament: 'Results, standings and pairings for {tournament}.',
			group: 'Results, standings and pairings for {group} in {tournament}.',
			playerInGroup: 'Games, results and rating change for {player} in {tournament}.',
			team: 'Matches and results for {team} in {tournament}.',
			performance: 'Individual performances in {tournament}.',
			player: '{player}: FIDE ratings, rating history and tournaments.',
			club: 'Chess club {club}: club information and rated players.',
			district: '{district}: clubs and players in the district.'
		},
		pages: {
			contact: {
				title: 'Feedback',
				subtitle: 'Have a suggestion or found a bug? Let us know!',
				form: {
					email: 'Your Email',
					emailPlaceholder: 'name@example.com',
					message: 'Message',
					messagePlaceholder: 'Share your thoughts, suggestions, or report an issue...',
					submit: 'Send Feedback',
					sending: 'Sending...',
					success: "Thank you for your feedback! We'll get back to you if needed.",
					error: 'Something went wrong. Please try again later.'
				},
				underConstruction: 'Under construction. Check back soon!'
			},
			changelog: {
				title: 'Changelog',
				subtitle: 'All notable changes to msvens chess.',
				unreleased: 'Unreleased'
			},
			events: {
				title: 'Upcoming Events',
				subtitle: 'Discover the latest chess tournaments and events happening in Sweden.',
				placeholder:
					'Event listings coming soon. This page will display upcoming tournaments with details, dates, and registration information.'
			},
			today: {
				title: 'Today',
				subtitle: 'Tournaments being played today.',
				loadError: 'Failed to load tournaments',
				empty: 'No tournaments found for today.'
			},
			calendar: {
				title: 'Tournament Calendar',
				subtitle: 'View the full calendar of chess events and tournaments across Sweden.',
				loadError: 'Failed to load tournaments',
				tournamentList: {
					tournament: 'Tournament',
					organizer: 'Organizer',
					start: 'Start',
					end: 'End',
					lastUpdated: 'Updated',
					loading: 'Loading tournaments...',
					noTournaments: 'No upcoming tournaments found'
				},
				tabs: {
					list: 'List',
					calendar: 'Calendar',
					map: 'Map'
				},
				tabsLabel: 'Views',
				views: {
					day: 'Day',
					week: 'Week',
					month: 'Month'
				},
				map: {
					loading: 'Loading map…',
					empty: 'No tournaments to show on the map.',
					unmapped: 'Not on the map ({count})',
					unmappedHint: 'Location unknown — these could not be placed on the map.',
					cityNote: 'Markers show each tournament’s city, not the exact venue.',
					attribution: 'City coordinates: GeoNames (CC BY 4.0)'
				},
				colors: 'Colors',
				nav: {
					today: 'Today',
					prev: 'Previous',
					next: 'Next',
					earliest: 'First event',
					latest: 'Last event'
				},
				moreEvents: '+{count} more',
				markerStart: 'Start date',
				markerEnd: 'End date',
				reversedDates: 'End date is before the start date — shown on the start date',
				viewLabel: 'View',
				dayModeLabel: 'Show tournaments on',
				dayModes: {
					played: 'Game days',
					dates: 'Tournament dates'
				},
				dayEvents: '{count} events on {date}',
				emptyDay: 'No tournaments this day',
				groupsPlaying: '{count} groups playing',
				continues: 'continues',
				dayDetails: {
					organizer: 'Organizer',
					city: 'City',
					type: 'Type',
					dateRange: 'Dates',
					viewResults: 'View results',
					startsToday: 'starts today',
					endsToday: 'ends today'
				}
			},
			results: {
				title: 'Tournament Results',
				subtitle: 'Check the latest results and standings.',
				wideRangeLoading: 'A wide date range can take longer to process…',
				placeholder:
					'Tournament results coming soon. This page will display comprehensive results, standings, and player statistics from completed tournaments.',
				filters: {
					dateRange: {
						title: 'Search by Date Range',
						startDate: 'Start Date',
						endDate: 'End Date',
						searchButton: 'Search',
						clearButton: 'Clear'
					},
					textSearch: {
						title: 'Search by Name or Location',
						placeholder: 'Enter tournament name or location...',
						searchButton: 'Search',
						clearButton: 'Clear',
						betaNotice: 'Note: Text search is in testing and may not return exact matches.'
					},
					groupLookup: {
						placeholder: 'Group id or link to a schack.se page',
						openButton: 'Open'
					}
				},
				tournamentList: {
					tournament: 'Tournament',
					organizer: 'Organizer',
					start: 'Start',
					end: 'End',
					lastUpdated: 'Updated',
					loading: 'Loading tournaments...',
					noTournaments: 'No tournaments found'
				}
			},
			players: {
				title: 'Players',
				subtitle: 'Search and explore chess players, their ratings, and tournament history.',
				search: {
					byName: 'Search by Name',
					byMemberId: 'Search by Member ID',
					byFideId: 'Search by FIDE ID',
					searchButton: 'Search',
					clearButton: 'Clear',
					noResults: 'No players found. Try a different search term.',
					nameSearchHint: 'No results \u2014 try "first last" (partial names work)',
					nameSearchHelper:
						'Both first and last name required (partial names work, e.g. "Mag Carl")',
					playerNotFound: 'Player not found',
					searchPlaceholder: 'Enter first or last name...',
					memberIdPlaceholder: 'Enter member ID...',
					fideIdPlaceholder: 'Enter FIDE ID...',
					namePlaceholder: 'First Last, e.g. Mag Carl'
				},
				recentPlayers: 'Recent Players'
			},
			playerDetail: {
				loading: 'Loading player information...',
				error: 'Failed to load player information',
				notFound: 'Player not found',
				backButton: 'Back to Players',
				monthlyEstimate: {
					title: 'Estimated rating · {month}',
					loading: 'Counting {month}…',
					empty: 'No rated games in {month} yet.',
					error: 'Could not count {month}.',
					scoreOf: '{score} of {games}',
					note: 'FIDE publishes ratings once a month, after the organiser has reported the tournament.'
				},
				playerInfo: {
					title: 'Player Information',
					memberId: 'Member ID',
					firstName: 'First Name',
					lastName: 'Last Name',
					club: 'Club',
					clubFallback: 'Club {id}'
				},
				eloRating: {
					title: 'Elo',
					standardRating: 'Elo',
					rapidRating: 'Rapid Elo',
					blitzRating: 'Blitz Elo',
					fideTitle: 'Title',
					date: 'Date',
					kFactor: 'K-Factor',
					noData: 'No Elo rating data available'
				},
				laskRating: {
					title: 'LASK',
					rating: 'Rating',
					date: 'Date',
					noData: 'No LASK rating data available'
				},
				additionalInfo: {
					title: 'Additional Information',
					fideId: 'FIDE ID',
					birthDate: 'Birth Date',
					birthYear: 'Birth Year'
				},
				tournamentHistory: {
					title: 'Tournament History',
					loading: 'Loading tournaments...',
					loadingProgress: 'Loading tournaments ({done} of {total})...',
					error: 'Could not retrieve data',
					noTournaments: 'No tournament history found.',
					noTournamentsOfType: 'No tournaments of this game type.',
					place: 'Place',
					points: 'Points',
					outcome: 'Outcome',
					registered: 'Registered'
				},
				tabs: {
					individual: 'Individual',
					team: 'Team',
					opponents: 'Opponents'
				},
				tabsLabel: 'Player history',
				timeControl: {
					label: 'Game Type',
					all: 'All',
					standard: 'Standard',
					rapid: 'Rapid',
					blitz: 'Blitz',
					mixed: 'Mixed',
					unrated: 'Unrated'
				},
				viewFullProfile: 'View Full Profile',
				opponentsTab: {
					title: 'Opponents',
					charts: {
						all: 'All',
						white: 'White',
						black: 'Black',
						noGames: 'No games'
					},
					table: {
						white: 'White',
						black: 'Black',
						result: 'Result',
						tournament: 'Tournament',
						retrieving: 'Retrieving',
						unknown: 'Unknown'
					},
					stats: {
						wins: 'Wins',
						draws: 'Draws',
						losses: 'Losses'
					},
					loading: 'Loading opponent statistics...',
					noOpponents: 'No opponents found',
					ratingNote: 'Latest ratings shown (may differ from game-time ratings)'
				},
				matches: 'Matches',
				total: 'Total',
				noMatchesFound: 'No matches found',
				loadingMatches: 'Loading matches...',
				of: 'of'
			},
			tournamentResults: {
				loading: 'Loading tournament results...',
				error: 'Error Loading Tournament',
				notFound: 'Tournament not found',
				groups: 'Groups',
				classes: 'Class',
				classFallback: 'Class {id}',
				finalResults: 'Final Results',
				ongoingResults: 'Results',
				statusOngoing: 'Ongoing',
				statusFinished: 'Finished',
				bye: 'Bye',
				walkover: 'W.O',
				unknownPlayer: 'Unknown player',
				noGroups: 'No groups found for this tournament',
				errors: {
					tournamentFetchFailed: 'Could not load the tournament',
					resultsLoadFailed: 'Could not load the results'
				},
				postponed: 'Postponed',
				adjudicated: 'adj',
				externalNotice: {
					individuallyPairedTeam: {
						prefix:
							"This is a team tournament with individual pairings. The team standings aren't available from the data source for this format — see the official results at",
						linkLabel: 'resultat.schack.se',
						suffix: '.'
					},
					series: {
						prefix:
							'This is a Grand Prix series. The series standings and the results of each stage are only available at',
						linkLabel: 'resultat.schack.se',
						suffix: '. Each stage is played as a tournament of its own.'
					}
				},
				finalResultsTable: {
					pos: 'Pos',
					name: 'Name',
					club: 'Club',
					ranking: 'Elo',
					gp: 'GP',
					won: '+',
					draw: '=',
					lost: '-',
					points: 'Pts',
					qp: 'QP',
					noResults: 'No results available for this group',
					loadingResults: 'Loading results...'
				},
				teamFinalResultsTable: {
					pos: 'Pos',
					team: 'Team',
					sp: 'GP',
					won: '+',
					draw: '=',
					lost: '-',
					pp: 'PP',
					mp: 'MP',
					noResults: 'No results available for this group',
					loadingResults: 'Loading results...'
				},
				roundByRound: {
					title: 'Rounds',
					white: 'White',
					black: 'Black',
					table: 'Table',
					elo: 'Elo',
					result: 'Result',
					noResults: 'No round results available for this group',
					round: 'Round',
					rounds: 'Rounds',
					noFilteredResults: 'No games with the selected players in this round'
				},
				standingsPlayback: {
					toggleLabel: 'Round-by-round standings',
					titleTemplate: 'Standings after round {round}',
					estimatedBadge: 'estimated',
					verifiedBadge: 'verified',
					verifiedNote: 'The final standings match the official result.',
					qpHeader: 'QP≈',
					noteReproduced:
						'The points are exact. The secondary tie-break ordering reproduces the official method and matches it closely, though the very deepest ties may differ slightly.',
					noteIndicative:
						'The points are exact. The secondary tie-break ordering is an estimate, so contenders level on points may be ordered differently from the official result.',
					loadError: 'Could not load round-by-round standings.',
					prevRound: 'Previous round',
					nextRound: 'Next round'
				},
				womenFilter: {
					toggleLabel: 'Women'
				},
				unratedGroup: {
					badge: 'Not rated',
					tooltip: 'Games in this group are not rated, so Elo is not shown.'
				},
				prizeCategories: {
					ratingPrizes: 'Rating prizes',
					agePrizes: 'Age prizes',
					womenPrizes: "Women's prizes",
					seniorPrizes: 'Veteran prizes',
					all: 'All'
				},
				qrCode: {
					show: 'Show QR code',
					hide: 'Hide QR code',
					label: 'QR code for this page'
				},
				print: {
					standings: 'Standings',
					rank: '#',
					name: 'Name',
					points: 'Points',
					tiebreak: 'TB',
					team: 'Team',
					matchPoints: 'MP',
					boardPoints: 'BP',
					home: 'Home',
					away: 'Away',
					noPairings: 'No pairings for this round',
					noStandings: 'No standings available',
					printSaveAsPdf: 'Print / Save as PDF',
					printAction: 'Print',
					allGroups: 'All groups',
					printThisGroup: 'Print',
					back: '← Back',
					fontSize: 'Font size',
					small: 'Small',
					medium: 'Medium',
					large: 'Large',
					autoFit: 'Auto-fit',
					qrSheet: 'QR page',
					qrScan: 'Scan to follow the results'
				},
				teamRoundResults: {
					board: 'Board',
					homeTeam: 'Home',
					awayTeam: 'Away',
					elo: 'Elo',
					result: 'Result'
				},
				tournamentStatus: {
					hasNotStarted: 'Tournament has not started yet',
					groupStarts: 'Group starts:',
					noResultsAvailable: 'No results available',
					groupCancelled: 'This group may have been cancelled',
					resultsComing: 'Results coming soon...'
				},
				registrationTable: {
					title: 'Registered Players',
					pos: '#',
					name: 'Name',
					club: 'Club',
					rating: 'Rating',
					noRegistrations: 'No registered players',
					loadingRegistrations: 'Loading registrations...'
				},
				liveUpdates: {
					label: 'Auto',
					lastUpdated: 'Updated',
					refresh: 'Refresh'
				},
				teamDetailPage: {
					backToStandings: 'Back to standings',
					teamNotFound: 'Team not found',
					matchesPlayed: 'MP',
					winDrawLoss: 'W-D-L',
					boardPoints: 'BP',
					matchPoints: 'Pts',
					noMatches: 'No matches played yet',
					position: 'Pos',
					teamAvgRating: 'Team Avg Rating',
					opponentAvgRating: 'Opponents Avg Rating'
				},
				individualPerformance: {
					link: 'Individual performance',
					title: 'Individual performance',
					backToResults: 'Back to results',
					loadingRatings: 'Loading ratings ({done} of {total})...',
					notAvailable: 'There is no individual performance list for this tournament.',
					performance: 'Perf',
					minGamesNote:
						'A performance rating requires at least {count} games against rated opponents.',
					noResults: 'No games played yet'
				}
			},
			elo: {
				navigation: {
					basics: 'Basics',
					formula: 'The Formula',
					finePrint: 'Fine Print',
					calculator: 'Calculator'
				},
				basics: { title: 'Elo Basics', subtitle: 'Understanding chess ratings' },
				calculation: { title: 'The Formula', subtitle: 'How Elo ratings are calculated' },
				finePrint: {
					title: 'Fine Print',
					subtitle: 'Qualification rules, K-factors, and edge cases'
				},
				expectedScoreWidget: {
					title: 'Try It: Expected Score',
					yourRating: 'Your rating',
					opponentRating: 'Opponent rating',
					yourExpected: 'Your expected score:',
					opponentExpected: 'Opponent expected score:',
					ratingDifference: 'Rating difference',
					points: 'points',
					capped: '(capped at 400)'
				},
				calculator: {
					title: 'Elo Calculator',
					player1: 'White',
					player2: 'Black',
					rating: 'Rating',
					eloType: 'Elo Type',
					standard: 'Standard',
					rapid: 'Rapid',
					blitz: 'Blitz',
					result: 'Result',
					player1Wins: 'White wins',
					draw: 'Draw',
					player2Wins: 'Black wins',
					kFactor: 'K-Factor',
					auto: 'Auto',
					manual: 'Manual',
					expectedScore: 'Expected Score',
					ratingChange: 'Rating Change',
					newRating: 'New Rating',
					inputMode: 'Input Mode',
					manualInput: 'Manual',
					ssfSearch: 'SSF Search',
					ssfId: 'SSF Id',
					fideId: 'FIDE Id',
					fideSearch: 'FIDE Search',
					topPlayers: 'Top Players',
					search: 'Search',
					enterRating: 'Enter rating',
					enterSsfId: 'Enter SSF ID',
					enterFideId: 'Enter FIDE ID',
					lookingUp: 'Looking up...',
					playerNotFound: 'Player not found',
					selectTopPlayer: 'Select a top player',
					loadingTopPlayers: 'Loading top players...',
					topList: 'Top list',
					topListOpen: 'Open',
					topListWomen: 'Women',
					topListJuniors: 'Juniors',
					topListGirls: 'Girls',
					noOfficialRating: 'No official Elo \u2014 using default rating of 1400',
					removeCap: 'Remove 400-point cap',
					uncappedNote: 'Uncapped \u2014 rating difference {difference} (normally capped at 400)',
					performanceRating: 'Performance',
					autoHint:
						"Uses the player's K-factor from SSF or FIDE when available, otherwise estimates from rating",
					fromProfile: 'profile'
				}
			},
			junior: {
				title: 'Stockholm Junior Grand Prix',
				subtitle: "Season-long standings for Stockholm's junior tournament series",
				officialPageLink: 'Official JGP pages ↗',
				navigation: {
					stockholmsJgp: 'Stockholms JGP'
				},
				tabs: {
					open: 'Open',
					girls: 'Girls'
				},
				tabsLabel: 'Standings',
				ageTabsLabel: 'Age classes',
				loading: 'Loading standings…',
				error: 'Could not load standings',
				noData: 'No standings available for this season.',
				lastUpdated: 'Updated',
				tournamentsHeading: 'Tournaments',
				eloNote: 'We show Rapid Elo, since most JGP tournaments are rapid.',
				infoColumn: 'Show Elo or birth year',
				infoOptions: { elo: 'Elo', born: 'Born' },
				table: {
					pos: '#',
					name: 'Name',
					elo: 'Elo R',
					born: 'Born',
					club: 'Club',
					total: 'Total'
				}
			},
			guide: {
				navigation: {
					formats: 'Tournament Formats'
				},
				formats: {
					title: 'Tournament Formats',
					subtitle: 'How chess tournaments are organized'
				}
			},
			organizations: {
				title: 'Clubs & Districts',
				subtitle: 'Explore chess clubs and districts in Sweden.',
				districtLabel: 'DISTRICT',
				clubLabel: 'CLUB',
				allDistricts: 'All Districts',
				allClubs: 'All Clubs',
				selectDistrict: 'Select district...',
				selectClub: 'Select club...',
				clubsCount: 'Clubs',
				street: 'Street',
				zipcode: 'Zipcode',
				city: 'City',
				email: 'Email',
				website: 'Website',
				schoolClub: 'School Club',
				includeSchoolClubs: 'Include school clubs',
				yes: 'Yes',
				no: 'No',
				clubNotFound: 'Club not found',
				districtNotFound: 'District not found',
				loading: 'Loading...',
				ratingList: {
					title: 'Rating List',
					dateLabel: 'RATING PERIOD',
					ratingTypeLabel: 'ELO TYPE',
					memberTypeLabel: 'MEMBER TYPE',
					standard: 'Elo - Standard',
					rapid: 'Elo - Rapid',
					blitz: 'Elo - Blitz',
					memberTypes: {
						all: 'All',
						women: 'Women',
						juniors: 'Juniors',
						cadets: 'Cadets',
						minors: 'Minors',
						kids: 'Kids',
						veterans: 'Veterans',
						y2cElementary: 'Y2C - Elementary',
						y2cGrade5: 'Y2C - Grade 5',
						y2cGrade6: 'Y2C - Grade 6',
						y2cMiddleSchool: 'Y2C - Middle School'
					},
					tableHeaders: {
						rank: 'NR',
						title: 'TITLE',
						firstName: 'FIRST NAME',
						lastName: 'LAST NAME',
						rating: 'Elo 1/1'
					},
					loading: 'Loading ratings, be patient...',
					noPlayers: 'No players found',
					loadFailed: 'Could not load the ratings',
					retry: 'Try again'
				},
				ssf: {
					title: 'SSF National Ranking',
					subtitle: 'Swedish Chess Federation national ranking list.',
					description: 'View the complete ranking of all rated players in Sweden.'
				},
				districts: {
					title: 'Districts',
					subtitle: 'Explore chess districts in Sweden.',
					selectDistrict: 'Select District'
				},
				clubs: {
					title: 'Clubs',
					subtitle: 'Find and explore chess clubs in Sweden.',
					searchPlaceholder: 'Search for a club...',
					browseByDistrict: 'Or browse by district',
					activeClubs: 'active clubs',
					district: 'District'
				},
				navigation: {
					ssfRanking: 'SSF Ranking',
					districts: 'Districts',
					clubs: 'Clubs',
					searchClubs: 'Search Clubs'
				},
				tabs: {
					clubs: 'Clubs',
					map: 'Club Map',
					districts: 'Districts',
					ssf: 'SSF Ranking'
				},
				tabsLabel: 'Sections',
				map: {
					loading: 'Loading map…',
					empty: 'No clubs to show on the map.',
					unmapped: 'Not on the map ({count})',
					unmappedHint: 'No address or city we could place — these aren’t on the map.',
					streetNote: 'Markers show each club’s street address where known, otherwise its city.',
					attribution: 'Coordinates: GeoNames + OpenStreetMap / Nominatim'
				},
				pagination: {
					showing: 'Showing',
					of: 'of',
					players: 'players',
					pages: 'Pages',
					previous: 'Previous page',
					next: 'Next page'
				}
			}
		}
	},
	sv: {
		navbar: {
			navigation: {
				upcomingEvents: 'Kommande Evenemang',
				today: 'Idag',
				calendar: 'Kalender',
				results: 'Resultat',
				players: 'Spelare',
				organizations: 'Klubbar & Distrikt',
				guide: 'Guide',
				junior: 'Junior'
			},
			language: {
				english: 'English',
				swedish: 'Svenska'
			},
			more: 'Mer',
			darkMode: 'Mörkt Läge',
			lightMode: 'Ljust Läge',
			menu: 'Meny',
			label: 'Huvudnavigering'
		},
		footer: {
			projectInfo: {
				title: 'msvens schack',
				subtitle: 'Moderniserar schackturneringar i Sverige'
			},
			navigation: {
				about: 'Om',
				contact: 'Kontakt',
				changelog: 'Ändringslogg'
			},
			label: 'Webbplatslänkar',
			external: {
				poweredBy: 'Drivs av'
			}
		},
		home: {
			hero: {
				title: 'Välkommen till',
				titleHighlight: 'msvens schack',
				subtitle:
					'Upptäck kommande turneringar, se resultat och håll dig uppdaterad med schackgemenskapen i Sverige.'
			},
			cards: {
				upcomingEvents: {
					title: 'Kommande Evenemang',
					description: 'Hitta de senaste turneringarna och evenemangen som händer i Sverige.',
					link: 'Bläddra Evenemang'
				},
				calendar: {
					title: 'Turneringskalender',
					description: 'Se den fullständiga kalendern för schackevenemang och turneringar.',
					link: 'Visa Kalender'
				},
				results: {
					title: 'Turneringsresultat',
					description: 'Kolla de senaste resultaten och placeringarna.',
					link: 'Visa Resultat'
				},
				players: {
					title: 'Spelare',
					description: 'Sök och utforska schackspelare, deras rating och turneringshistorik.',
					link: 'Bläddra Spelare'
				},
				organizations: {
					title: 'Klubbar & Distrikt',
					description: 'Utforska schackklubbar och distrikt i Sverige.',
					link: 'Bläddra Organisationer'
				}
			},
			about: {
				title: 'Om msvens schack',
				paragraph1:
					'Denna moderna schackportal kompletterar Svenska Schackförbundets webbplats, med fokus specifikt på turneringsupptäckt och hantering. Vi bygger ett användarvänligt gränssnitt som gör det enkelt för schackspelare på alla nivåer att hitta och delta i schackevenemang över hela Sverige.',
				paragraph2:
					'Oavsett om du är en nybörjare som letar efter din första turnering eller en erfaren spelare som spårar resultat, ger msvens schack dig verktygen du behöver för att hålla dig uppdaterad med schackgemenskapen.'
			},
			partners: {
				collaborationLabel: 'Hämtar data från',
				usingLabel: 'Och'
			}
		},
		common: {
			eloLabels: {
				standard: 'Elo',
				rapid: 'Snabb Elo',
				blitz: 'Blixt Elo',
				lask: 'LASK',
				ratingHistory: 'Rankingutveckling',
				loadingHistory: 'Laddar historik...',
				eloChange: 'Elo +/-',
				performanceRating: 'Elo prestation',
				performanceOneGame: '1 parti',
				performanceGames: '{count} partier',
				rapidEloChange: 'Snabb Elo +/-',
				blitzEloChange: 'Blixt Elo +/-',
				noHistory: 'Ingen ratinghistorik tillgänglig',
				historyError: 'Kunde inte hämta ratinghistoriken'
			},
			actions: {
				search: 'Sök',
				clear: 'Rensa'
			},
			datePicker: {
				placeholder: 'Välj datum',
				previousMonth: 'Föregående månad',
				nextMonth: 'Nästa månad',
				previousYear: 'Föregående år',
				nextYear: 'Nästa år'
			},
			filters: {
				all: 'Alla'
			},
			labels: {
				date: 'Datum'
			},
			states: {
				loading: 'Laddar...'
			}
		},
		components: {
			districtFilter: {
				loading: 'Laddar organisationer...',
				district: 'Distrikt',
				all: 'Alla',
				allDistricts: 'Alla distrikt',
				showAll: 'Visa alla',
				other: 'Övriga',
				tournamentsWithoutDistrict: 'Turneringar utan distrikt'
			},
			playerHistory: {
				teamTournamentHistory: 'Lagturneringshistorik kommer snart',
				opponentStatistics: 'Motståndarstatistik kommer snart'
			},
			tournamentCategoryFilter: {
				label: 'Kategori',
				all: 'Alla',
				team: 'Lag',
				individual: 'Individuell'
			},
			tournamentTypeFilter: {
				label: 'Typ',
				all: 'Alla',
				allsvenskan: 'Allsvenskan',
				individual: 'Individuell',
				smTree: 'SM-Trean',
				schoolSm: 'Skol-SM',
				svenskaCupen: 'Svenska Cupen',
				grandPrix: 'Grand Prix',
				yes2chess: 'Yes2Chess',
				schackfyran: 'Schackfyran'
			},
			tournamentStateFilter: {
				label: 'Status',
				all: 'Alla',
				registration: 'Anmälan öppen',
				started: 'Pågående',
				finished: 'Avslutad'
			},
			tournamentSearch: {
				missingDates: 'Välj både start- och slutdatum',
				missingText: 'Ange ett sökord',
				loadFailed: 'Kunde inte hämta turneringar',
				searchFailed: 'Kunde inte söka turneringar',
				searchTruncated:
					'Sökningen nådde maxantalet träffar. Du behöver vara mer specifik om du inte hittade din turnering.',
				invalidGroup: 'Ange ett grupp-id eller en länk till en schack.se sida',
				groupNotFound: 'Ingen grupp med id {id}',
				groupLookupFailed: 'Kunde inte slå upp gruppen'
			},
			textDisplay: {
				expand: 'Visa mer',
				collapse: 'Visa mindre'
			},
			selectableList: {
				selectPlaceholder: 'Välj...',
				filterPlaceholder: 'Skriv för att filtrera...',
				noResults: 'Inga träffar',
				resultCount: '{shown} av {total}'
			}
		},
		notFound: {
			title: 'Vi kunde inte hitta sidan',
			message: 'Sidan du letar efter finns inte, eller har flyttats.',
			home: 'Till startsidan',
			errorTitle: 'Något gick fel',
			errorMessage: 'Något gick fel när sidan skulle visas. Försök igen, eller gå till startsidan.',
			tournament: 'Turneringen hittades inte',
			group: 'Gruppen finns inte i den här turneringen',
			playerInGroup: 'Spelaren finns inte i den här gruppen',
			toTournament: 'Till turneringen',
			toOrganizations: 'Till organisationer',
			toPlayers: 'Sök spelare'
		},
		seo: {
			home: 'Svensk schack på ett ställe: turneringskalender, live- och historiska resultat, spelarrating och Elo-verktyg.',
			about:
				'Om msvens chess: vem som står bakom sajten, vilken data den använder och hur den är byggd.',
			calculator: 'Räkna ut Elo-förändringar som FIDE gör, för ett parti eller en hel turnering.',
			tournament: 'Resultat, ställning och lottning för {tournament}.',
			group: 'Resultat, ställning och lottning för {group} i {tournament}.',
			playerInGroup: 'Partier, resultat och ratingförändring för {player} i {tournament}.',
			team: 'Matcher och resultat för {team} i {tournament}.',
			performance: 'Individuella prestationer i {tournament}.',
			player: '{player}: FIDE-rating, ratinghistorik och turneringar.',
			club: 'Schackklubben {club}: klubbinformation och ratade spelare.',
			district: '{district}: klubbar och spelare i distriktet.'
		},
		pages: {
			contact: {
				title: 'Feedback',
				subtitle: 'Har du ett förslag eller hittat en bugg? Hör av dig!',
				form: {
					email: 'Din e-post',
					emailPlaceholder: 'namn@example.com',
					message: 'Meddelande',
					messagePlaceholder: 'Dela dina tankar, förslag eller rapportera ett problem...',
					submit: 'Skicka feedback',
					sending: 'Skickar...',
					success: 'Tack för din feedback! Vi återkommer om det behövs.',
					error: 'Något gick fel. Försök igen senare.'
				},
				underConstruction: 'Under uppbyggnad. Titta in snart igen!'
			},
			changelog: {
				title: 'Ändringslogg',
				subtitle: 'Alla noterbara ändringar i msvens schack.',
				unreleased: 'Ej släppt'
			},
			events: {
				title: 'Kommande Evenemang',
				subtitle: 'Upptäck de senaste schackturneringarna och evenemangen som händer i Sverige.',
				placeholder:
					'Evenemangslistor kommer snart. Denna sida kommer att visa kommande turneringar med detaljer, datum och registreringsinformation.'
			},
			today: {
				title: 'Idag',
				subtitle: 'Turneringar som spelas idag.',
				loadError: 'Kunde inte ladda turneringar',
				empty: 'Inga turneringar hittades för idag.'
			},
			calendar: {
				title: 'Turneringskalender',
				subtitle:
					'Se den fullständiga kalendern för schackevenemang och turneringar över hela Sverige.',
				loadError: 'Kunde inte ladda turneringar',
				tournamentList: {
					tournament: 'Turnering',
					organizer: 'Arrangör',
					start: 'Start',
					end: 'Slut',
					lastUpdated: 'Uppdaterad',
					loading: 'Laddar turneringar...',
					noTournaments: 'Inga kommande turneringar hittades'
				},
				tabs: {
					list: 'Lista',
					calendar: 'Kalender',
					map: 'Karta'
				},
				tabsLabel: 'Visningar',
				views: {
					day: 'Dag',
					week: 'Vecka',
					month: 'Månad'
				},
				map: {
					loading: 'Laddar karta…',
					empty: 'Inga turneringar att visa på kartan.',
					unmapped: 'Inte på kartan ({count})',
					unmappedHint: 'Okänd plats — dessa kunde inte placeras på kartan.',
					cityNote: 'Markörerna visar varje turnerings ort, inte exakt spellokal.',
					attribution: 'Ortskoordinater: GeoNames (CC BY 4.0)'
				},
				colors: 'Färger',
				nav: {
					today: 'Idag',
					prev: 'Föregående',
					next: 'Nästa',
					earliest: 'Första evenemanget',
					latest: 'Sista evenemanget'
				},
				moreEvents: '+{count} fler',
				markerStart: 'Startdatum',
				markerEnd: 'Slutdatum',
				reversedDates: 'Slutdatum är före startdatum — visas på startdatumet',
				viewLabel: 'Vy',
				dayModeLabel: 'Visa turneringar på',
				dayModes: {
					played: 'Speldagar',
					dates: 'Turneringsdatum'
				},
				dayEvents: '{count} evenemang den {date}',
				emptyDay: 'Inga tävlingar denna dag',
				groupsPlaying: '{count} grupper spelar',
				continues: 'fortsätter',
				dayDetails: {
					organizer: 'Arrangör',
					city: 'Ort',
					type: 'Typ',
					dateRange: 'Datum',
					viewResults: 'Visa resultat',
					startsToday: 'startar idag',
					endsToday: 'slutar idag'
				}
			},
			results: {
				title: 'Turneringsresultat',
				subtitle: 'Kolla de senaste resultaten och placeringarna.',
				wideRangeLoading: 'Ett brett datumintervall kan ta längre tid att bearbeta…',
				placeholder:
					'Turneringsresultat kommer snart. Denna sida kommer att visa omfattande resultat, placeringar och spelarstatistik från avslutade turneringar.',
				filters: {
					dateRange: {
						title: 'Sök efter Datumintervall',
						startDate: 'Startdatum',
						endDate: 'Slutdatum',
						searchButton: 'Sök',
						clearButton: 'Rensa'
					},
					textSearch: {
						title: 'Sök efter Namn eller Plats',
						placeholder: 'Ange turneringsnamn eller plats...',
						searchButton: 'Sök',
						clearButton: 'Rensa',
						betaNotice: 'Obs: Textsökning är under testning och kan ge inexakta resultat.'
					},
					groupLookup: {
						placeholder: 'Grupp-id eller länk till schack.se sida',
						openButton: 'Öppna'
					}
				},
				tournamentList: {
					tournament: 'Turnering',
					organizer: 'Arrangör',
					start: 'Start',
					end: 'Slut',
					lastUpdated: 'Uppdaterad',
					loading: 'Laddar turneringar...',
					noTournaments: 'Inga turneringar hittades'
				}
			},
			players: {
				title: 'Spelare',
				subtitle: 'Sök och utforska schackspelare, deras rating och turneringshistorik.',
				search: {
					byName: 'Sök efter Namn',
					byMemberId: 'Sök efter Medlems-ID',
					byFideId: 'Sök efter FIDE-ID',
					searchButton: 'Sök',
					clearButton: 'Rensa',
					noResults: 'Inga spelare hittades. Prova en annan sökterm.',
					nameSearchHint: 'Inga resultat \u2014 prova "förnamn efternamn" (del av namn fungerar)',
					nameSearchHelper:
						'Både för- och efternamn krävs (del av namn fungerar, t.ex. "Mag Carl")',
					playerNotFound: 'Spelare hittades inte',
					searchPlaceholder: 'Ange förnamn eller efternamn...',
					memberIdPlaceholder: 'Ange medlems-ID...',
					fideIdPlaceholder: 'Ange FIDE-ID...',
					namePlaceholder: 'Förnamn Efternamn, t.ex. Mag Carl'
				},
				recentPlayers: 'Senaste Spelare'
			},
			playerDetail: {
				loading: 'Laddar spelarinformation...',
				error: 'Misslyckades att ladda spelarinformation',
				notFound: 'Spelare hittades inte',
				backButton: 'Tillbaka till Spelare',
				monthlyEstimate: {
					title: 'Uppskattad rating · {month}',
					loading: 'Räknar {month}…',
					empty: 'Inga ratade partier i {month} ännu.',
					error: 'Kunde inte räkna {month}.',
					scoreOf: '{score} av {games}',
					note: 'FIDE publicerar ratingen en gång i månaden, när arrangören har rapporterat turneringen.'
				},
				playerInfo: {
					title: 'Spelarinformation',
					memberId: 'Medlems-ID',
					firstName: 'Förnamn',
					lastName: 'Efternamn',
					club: 'Klubb',
					clubFallback: 'Klubb {id}'
				},
				eloRating: {
					title: 'Elo',
					standardRating: 'Elo',
					rapidRating: 'Snabb Elo',
					blitzRating: 'Blixt Elo',
					fideTitle: 'Titel',
					date: 'Datum',
					kFactor: 'K-Faktor',
					noData: 'Ingen Elo ratingdata tillgänglig'
				},
				laskRating: {
					title: 'LASK',
					rating: 'Rating',
					date: 'Datum',
					noData: 'Ingen LASK ratingdata tillgänglig'
				},
				additionalInfo: {
					title: 'Ytterligare Information',
					fideId: 'FIDE ID',
					birthDate: 'Födelsedatum',
					birthYear: 'Födelseår'
				},
				tournamentHistory: {
					title: 'Turneringshistorik',
					loading: 'Laddar turneringar...',
					loadingProgress: 'Laddar turneringar ({done} av {total})...',
					error: 'Kunde inte hämta data',
					noTournaments: 'Ingen turneringshistorik hittades.',
					noTournamentsOfType: 'Inga turneringar med den här speltypen.',
					place: 'Placering',
					points: 'Poäng',
					outcome: 'Utfall',
					registered: 'Anmäld'
				},
				tabs: {
					individual: 'Individuell',
					team: 'Lag',
					opponents: 'Motståndare'
				},
				tabsLabel: 'Spelarhistorik',
				timeControl: {
					label: 'Speltyp',
					all: 'Alla',
					standard: 'Normal',
					rapid: 'Snabbschack',
					blitz: 'Blixtschack',
					mixed: 'Mixade',
					unrated: 'Oratade'
				},
				viewFullProfile: 'Visa Full Profil',
				opponentsTab: {
					title: 'Motståndare',
					charts: {
						all: 'Alla',
						white: 'Vit',
						black: 'Svart',
						noGames: 'Inga partier'
					},
					table: {
						white: 'Vit',
						black: 'Svart',
						result: 'Resultat',
						tournament: 'Turnering',
						retrieving: 'Hämtar',
						unknown: 'Okänd'
					},
					stats: {
						wins: 'Vinster',
						draws: 'Remier',
						losses: 'Förluster'
					},
					loading: 'Laddar motståndarstatistik...',
					noOpponents: 'Inga motståndare funna',
					ratingNote: 'Senaste rating visas (kan skilja sig från rating vid partitillfället)'
				},
				matches: 'Partier',
				total: 'Totalt',
				noMatchesFound: 'Inga partier hittades',
				loadingMatches: 'Laddar partier...',
				of: 'av'
			},
			tournamentResults: {
				loading: 'Laddar turneringsresultat...',
				error: 'Fel vid laddning av turnering',
				notFound: 'Turnering hittades inte',
				groups: 'Grupper',
				classes: 'Klass',
				classFallback: 'Klass {id}',
				finalResults: 'Slutresultat',
				ongoingResults: 'Resultat',
				statusOngoing: 'Pågående',
				statusFinished: 'Avslutad',
				bye: 'Frirond',
				walkover: 'W.O',
				unknownPlayer: 'Okänd spelare',
				noGroups: 'Inga grupper hittades för denna turnering',
				errors: {
					tournamentFetchFailed: 'Kunde inte hämta turneringen',
					resultsLoadFailed: 'Kunde inte hämta resultaten'
				},
				postponed: 'Uppskjutet',
				adjudicated: 'domslut',
				externalNotice: {
					individuallyPairedTeam: {
						prefix:
							'Detta är en lagturnering med individuell lottning. Lagtabellen är inte tillgänglig från datakällan för detta format — se de officiella resultaten på',
						linkLabel: 'resultat.schack.se',
						suffix: '.'
					},
					series: {
						prefix:
							'Detta är en Grand Prix-serie. Seriens ställning och resultaten från deltävlingarna finns bara på',
						linkLabel: 'resultat.schack.se',
						suffix: '. Varje deltävling spelas som en egen turnering.'
					}
				},
				finalResultsTable: {
					pos: 'Plac',
					name: 'Namn',
					club: 'Klubb',
					ranking: 'Elo',
					gp: 'SP',
					won: '+',
					draw: '=',
					lost: '-',
					points: 'P',
					qp: 'KP',
					noResults: 'Inga resultat tillgängliga för denna grupp',
					loadingResults: 'Laddar resultat...'
				},
				teamFinalResultsTable: {
					pos: 'Plac',
					team: 'Lag',
					sp: 'SP',
					won: '+',
					draw: '=',
					lost: '-',
					pp: 'PP',
					mp: 'MP',
					noResults: 'Inga resultat tillgängliga för denna grupp',
					loadingResults: 'Laddar resultat...'
				},
				roundByRound: {
					title: 'Ronder',
					white: 'Vit',
					black: 'Svart',
					table: 'Bord',
					elo: 'Elo',
					result: 'Resultat',
					noResults: 'Inga rondresultat tillgängliga för denna grupp',
					round: 'Rond',
					rounds: 'Ronder',
					noFilteredResults: 'Inga partier med de valda spelarna i denna rond'
				},
				standingsPlayback: {
					toggleLabel: 'Ställning per rond',
					titleTemplate: 'Ställning efter rond {round}',
					estimatedBadge: 'uppskattad',
					verifiedBadge: 'verifierad',
					verifiedNote: 'Slutställningen stämmer med det officiella resultatet.',
					qpHeader: 'KP≈',
					noteReproduced:
						'Poängen är exakta. Den sekundära särskiljningsordningen återskapar den officiella metoden och stämmer mycket nära, men de allra djupaste delningarna kan avvika något.',
					noteIndicative:
						'Poängen är exakta. Den sekundära särskiljningsordningen är en uppskattning, så deltagare med lika poäng kan placeras i annan ordning än i det officiella resultatet.',
					loadError: 'Det gick inte att ladda ställning per rond.',
					prevRound: 'Föregående rond',
					nextRound: 'Nästa rond'
				},
				womenFilter: {
					toggleLabel: 'Damer'
				},
				unratedGroup: {
					badge: 'Ej ratingberäknad',
					tooltip: 'Partierna i den här gruppen ratingberäknas inte, så Elo visas inte.'
				},
				prizeCategories: {
					ratingPrizes: 'Rankingpriser',
					agePrizes: 'Ålderspriser',
					womenPrizes: 'Dampriser',
					seniorPrizes: 'Veteranpriser',
					all: 'Alla'
				},
				qrCode: {
					show: 'Visa QR-kod',
					hide: 'Dölj QR-kod',
					label: 'QR-kod till sidan'
				},
				print: {
					standings: 'Ställning',
					rank: '#',
					name: 'Namn',
					points: 'Poäng',
					tiebreak: 'Särsk',
					team: 'Lag',
					matchPoints: 'MP',
					boardPoints: 'BP',
					home: 'Hemma',
					away: 'Borta',
					noPairings: 'Inga partier för denna rond',
					noStandings: 'Ingen ställning tillgänglig',
					printSaveAsPdf: 'Skriv ut / spara som PDF',
					printAction: 'Skriv ut',
					allGroups: 'Alla grupper',
					printThisGroup: 'Skriv ut',
					back: '← Tillbaka',
					fontSize: 'Textstorlek',
					small: 'Liten',
					medium: 'Mellan',
					large: 'Stor',
					autoFit: 'Autoanpassa',
					qrSheet: 'QR-sida',
					qrScan: 'Skanna för att följa resultaten'
				},
				teamRoundResults: {
					board: 'Bräde',
					homeTeam: 'Hemma',
					awayTeam: 'Borta',
					elo: 'Elo',
					result: 'Resultat'
				},
				tournamentStatus: {
					hasNotStarted: 'Turneringen har inte startat än',
					groupStarts: 'Grupp börjar:',
					noResultsAvailable: 'Inga resultat tillgängliga',
					groupCancelled: 'Denna grupp kan ha ställts in',
					resultsComing: 'Resultat kommer snart...'
				},
				registrationTable: {
					title: 'Anmälda spelare',
					pos: '#',
					name: 'Namn',
					club: 'Klubb',
					rating: 'Rating',
					noRegistrations: 'Inga anmälda spelare',
					loadingRegistrations: 'Laddar anmälningar...'
				},
				liveUpdates: {
					label: 'Auto',
					lastUpdated: 'Uppdaterad',
					refresh: 'Uppdatera'
				},
				teamDetailPage: {
					backToStandings: 'Tillbaka till ställning',
					teamNotFound: 'Laget hittades inte',
					matchesPlayed: 'MP',
					winDrawLoss: 'V-R-F',
					boardPoints: 'BP',
					matchPoints: 'P',
					noMatches: 'Inga matcher spelade ännu',
					position: 'Plac',
					teamAvgRating: 'Lagets medelranking',
					opponentAvgRating: 'Motståndarnas medelranking'
				},
				individualPerformance: {
					link: 'Individuell prestation',
					title: 'Individuell prestation',
					backToResults: 'Tillbaka till resultat',
					loadingRatings: 'Laddar ratingar ({done} av {total})...',
					notAvailable:
						'Det finns ingen lista över individuell prestation för den här turneringen.',
					performance: 'Perf',
					minGamesNote: 'Prestationsrating kräver minst {count} partier mot ratade motståndare.',
					noResults: 'Inga partier spelade ännu'
				}
			},
			elo: {
				navigation: {
					basics: 'Grunder',
					formula: 'Formeln',
					finePrint: 'Detaljerna',
					calculator: 'Kalkylator'
				},
				basics: { title: 'Elo-grunder', subtitle: 'Förstå schackratingar' },
				calculation: { title: 'Formeln', subtitle: 'Hur Elo-rating beräknas' },
				finePrint: {
					title: 'Detaljerna',
					subtitle: 'Kvalificeringsregler, K-faktorer och specialfall'
				},
				expectedScoreWidget: {
					title: 'Testa: Förväntat resultat',
					yourRating: 'Din rating',
					opponentRating: 'Motståndarens rating',
					yourExpected: 'Ditt förväntade resultat:',
					opponentExpected: 'Motståndarens förväntade resultat:',
					ratingDifference: 'Ratingskillnad',
					points: 'poäng',
					capped: '(begränsad till 400)'
				},
				calculator: {
					title: 'Elo-kalkylator',
					player1: 'Vit',
					player2: 'Svart',
					rating: 'Rating',
					eloType: 'Elo-typ',
					standard: 'Standard',
					rapid: 'Snabb',
					blitz: 'Blixt',
					result: 'Resultat',
					player1Wins: 'Vit vinner',
					draw: 'Remi',
					player2Wins: 'Svart vinner',
					kFactor: 'K-faktor',
					auto: 'Auto',
					manual: 'Manuell',
					expectedScore: 'Förväntat resultat',
					ratingChange: 'Ratingändring',
					newRating: 'Ny rating',
					inputMode: 'Inmatningsläge',
					manualInput: 'Manuell',
					ssfSearch: 'SSF-sök',
					ssfId: 'SSF-Id',
					fideId: 'FIDE-Id',
					fideSearch: 'FIDE-sök',
					topPlayers: 'Toppspelare',
					search: 'Sök',
					enterRating: 'Ange rating',
					enterSsfId: 'Ange SSF-ID',
					enterFideId: 'Ange FIDE-ID',
					lookingUp: 'Söker...',
					playerNotFound: 'Spelare hittades inte',
					selectTopPlayer: 'Välj en toppspelare',
					loadingTopPlayers: 'Laddar toppspelare...',
					topList: 'Topplista',
					topListOpen: 'Öppen',
					topListWomen: 'Damer',
					topListJuniors: 'Juniorer',
					topListGirls: 'Flickor',
					noOfficialRating: 'Ingen officiell Elo \u2014 använder standardrating 1400',
					removeCap: 'Ta bort 400-poängsgräns',
					uncappedNote:
						'Utan gräns \u2014 ratingskillnad {difference} (normalt begränsad till 400)',
					performanceRating: 'Prestation',
					autoHint:
						'Använder spelarens K-faktor från SSF eller FIDE om tillgänglig, annars uppskattas den utifrån rating',
					fromProfile: 'profil'
				}
			},
			junior: {
				title: 'Stockholms Junior Grand Prix',
				subtitle: 'Säsongsställning för Stockholms juniortävlingsserie',
				officialPageLink: 'Officiella JGP-sidor ↗',
				navigation: {
					stockholmsJgp: 'Stockholms JGP'
				},
				tabs: {
					open: 'Öppen',
					girls: 'Tjejer'
				},
				tabsLabel: 'Ställningar',
				ageTabsLabel: 'Åldersklasser',
				loading: 'Laddar ställning…',
				error: 'Kunde inte ladda ställningen',
				noData: 'Ingen ställning tillgänglig för den här säsongen.',
				lastUpdated: 'Uppdaterad',
				tournamentsHeading: 'Tävlingar',
				eloNote: 'Vi visar Snabb Elo eftersom de flesta JGP-tävlingar spelas i snabbschack.',
				infoColumn: 'Visa Elo eller födelseår',
				infoOptions: { elo: 'Elo', born: 'Född' },
				table: {
					pos: '#',
					name: 'Namn',
					elo: 'Elo S',
					born: 'Född',
					club: 'Klubb',
					total: 'Totalt'
				}
			},
			guide: {
				navigation: {
					formats: 'Turneringsformat'
				},
				formats: {
					title: 'Turneringsformat',
					subtitle: 'Hur schackturneringar organiseras'
				}
			},
			organizations: {
				title: 'Klubbar & Distrikt',
				subtitle: 'Utforska schackklubbar och distrikt i Sverige.',
				districtLabel: 'DISTRIKT',
				clubLabel: 'KLUBB',
				allDistricts: 'Alla distrikt',
				allClubs: 'Alla klubbar',
				selectDistrict: 'Välj distrikt...',
				selectClub: 'Välj klubb...',
				clubsCount: 'Klubbar',
				street: 'Gata',
				zipcode: 'Postnummer',
				city: 'Stad',
				email: 'E-post',
				website: 'Webbplats',
				schoolClub: 'Skolklubb',
				includeSchoolClubs: 'Visa skolklubbar',
				yes: 'Ja',
				no: 'Nej',
				clubNotFound: 'Klubben hittades inte',
				districtNotFound: 'Distriktet hittades inte',
				loading: 'Laddar...',
				ratingList: {
					title: 'Rankinglista',
					dateLabel: 'RANKINGPERIOD',
					ratingTypeLabel: 'ELO-TYP',
					memberTypeLabel: 'MEDLEMSTYP',
					standard: 'Elo - Långparti',
					rapid: 'Elo - Snabb',
					blitz: 'Elo - Blixt',
					memberTypes: {
						all: 'Alla',
						women: 'Damer',
						juniors: 'Juniorer',
						cadets: 'Kadetter',
						minors: 'Miniorer',
						kids: 'Knattar',
						veterans: 'Veteraner',
						y2cElementary: 'Y2C - Lågstadiet',
						y2cGrade5: 'Y2C - Femman',
						y2cGrade6: 'Y2C - Sexan',
						y2cMiddleSchool: 'Y2C - Högstadiet'
					},
					tableHeaders: {
						rank: 'NR',
						title: 'TITEL',
						firstName: 'FÖRNAMN',
						lastName: 'EFTERNAMN',
						rating: 'Elo 1/1'
					},
					loading: 'Laddar rating, ha tålamod...',
					noPlayers: 'Inga spelare hittades',
					loadFailed: 'Kunde inte hämta ratingen',
					retry: 'Försök igen'
				},
				ssf: {
					title: 'SSF Nationell Ranking',
					subtitle: 'Svenska Schackförbundets nationella rankinglista.',
					description: 'Se den kompletta rankingen av alla rankade spelare i Sverige.'
				},
				districts: {
					title: 'Distrikt',
					subtitle: 'Utforska schackdistrikt i Sverige.',
					selectDistrict: 'Välj distrikt'
				},
				clubs: {
					title: 'Klubbar',
					subtitle: 'Hitta och utforska schackklubbar i Sverige.',
					searchPlaceholder: 'Sök efter en klubb...',
					browseByDistrict: 'Eller bläddra efter distrikt',
					activeClubs: 'aktiva klubbar',
					district: 'Distrikt'
				},
				navigation: {
					ssfRanking: 'SSF Ranking',
					districts: 'Distrikt',
					clubs: 'Klubbar',
					searchClubs: 'Sök klubbar'
				},
				tabs: {
					clubs: 'Klubbar',
					map: 'Klubbkarta',
					districts: 'Distrikt',
					ssf: 'SSF Ranking'
				},
				tabsLabel: 'Avdelningar',
				map: {
					loading: 'Laddar karta…',
					empty: 'Inga klubbar att visa på kartan.',
					unmapped: 'Inte på kartan ({count})',
					unmappedHint: 'Ingen adress eller ort kunde placeras — dessa visas inte på kartan.',
					streetNote: 'Markörerna visar varje klubbs gatuadress där den är känd, annars orten.',
					attribution: 'Koordinater: GeoNames + OpenStreetMap / Nominatim'
				},
				pagination: {
					showing: 'Visar',
					of: 'av',
					players: 'spelare',
					pages: 'Sidor',
					previous: 'Föregående sida',
					next: 'Nästa sida'
				}
			}
		}
	}
};

export function getTranslation(language: Language): Translations {
	return translations[language];
}

/** The button names inside mellow-ui's `DatePicker`. */
export function datePickerLabels(t: Translations): DatePickerLabels {
	const { previousMonth, nextMonth, previousYear, nextYear } = t.common.datePicker;
	return { previousMonth, nextMonth, previousYear, nextYear, clear: t.common.actions.clear };
}

/** The texts inside a searchable mellow-ui `Select`. */
export function selectLabels(t: Translations): SelectLabels {
	const list = t.components.selectableList;
	return {
		search: list.filterPlaceholder,
		noResults: list.noResults,
		count: (shown, total) =>
			list.resultCount.replace('{shown}', String(shown)).replace('{total}', String(total))
	};
}
