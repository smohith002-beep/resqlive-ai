// International Adaptive Geographic Administration Schema
// Dynamically adjusts terminology and cascading subdivisions per country

export interface IntlDivisionLevel2 {
  name: string;
  localities: string[];
  lat?: number;
  lng?: number;
}

export interface IntlDivisionLevel1 {
  name: string;
  code?: string;
  lat: number;
  lng: number;
  level2Divisions: IntlDivisionLevel2[];
}

export interface IntlCountrySchema {
  countryCode: string;
  countryName: string;
  level1Label: string; // e.g. "State", "Prefecture", "Region", "Province"
  level2Label: string; // e.g. "County", "Municipality", "Department", "Local Authority"
  level3Label: string; // e.g. "City / Town", "Commune", "Locality", "Suburb"
  lat: number;
  lng: number;
  divisions: IntlDivisionLevel1[];
}

export const INTERNATIONAL_COUNTRIES: IntlCountrySchema[] = [
  {
    countryCode: 'US',
    countryName: 'United States',
    level1Label: 'State',
    level2Label: 'County',
    level3Label: 'City / Town',
    lat: 37.0902,
    lng: -95.7129,
    divisions: [
      {
        name: 'California',
        code: 'CA',
        lat: 36.7783,
        lng: -119.4179,
        level2Divisions: [
          {
            name: 'Los Angeles County',
            localities: ['Los Angeles', 'Long Beach', 'Santa Monica', 'Pasadena', 'Glendale', 'Malibu']
          },
          {
            name: 'San Francisco County',
            localities: ['San Francisco Downtown', 'Mission District', 'Sunset District', 'Presidio', 'SOMA']
          },
          {
            name: 'Santa Clara County (Silicon Valley)',
            localities: ['San Jose', 'Palo Alto', 'Mountain View', 'Cupertino', 'Sunnyvale']
          },
          {
            name: 'San Diego County',
            localities: ['San Diego', 'Chula Vista', 'Carlsbad', 'La Jolla', 'Coronado']
          }
        ]
      },
      {
        name: 'New York',
        code: 'NY',
        lat: 40.7128,
        lng: -74.006,
        level2Divisions: [
          {
            name: 'New York County (Manhattan)',
            localities: ['Midtown', 'Lower Manhattan', 'Harlem', 'Upper East Side', 'Chelsea']
          },
          {
            name: 'Kings County (Brooklyn)',
            localities: ['Williamsburg', 'DUMBO', 'Brooklyn Heights', 'Bushwick', 'Flatbush']
          },
          {
            name: 'Queens County',
            localities: ['Astoria', 'Flushing', 'Long Island City', 'Forest Hills']
          }
        ]
      },
      {
        name: 'Texas',
        code: 'TX',
        lat: 31.9686,
        lng: -99.9018,
        level2Divisions: [
          {
            name: 'Harris County (Houston)',
            localities: ['Downtown Houston', 'The Woodlands', 'Katy', 'Baytown', 'Sugar Land']
          },
          {
            name: 'Travis County (Austin)',
            localities: ['Downtown Austin', 'South Congress', 'Domain', 'Round Rock', 'Zilker']
          },
          {
            name: 'Dallas County',
            localities: ['Downtown Dallas', 'Uptown', 'Irving', 'Garland', 'Richardson']
          }
        ]
      },
      {
        name: 'Florida',
        code: 'FL',
        lat: 27.6648,
        lng: -81.5158,
        level2Divisions: [
          {
            name: 'Miami-Dade County',
            localities: ['Miami', 'Miami Beach', 'Coral Gables', 'Doral', 'Homestead']
          },
          {
            name: 'Orange County (Orlando)',
            localities: ['Downtown Orlando', 'Winter Park', 'Lake Nona', 'Apopka']
          }
        ]
      }
    ]
  },
  {
    countryCode: 'GB',
    countryName: 'United Kingdom',
    level1Label: 'Constituent Country / Region',
    level2Label: 'Local Authority / Borough',
    level3Label: 'Locality / Neighborhood',
    lat: 55.3781,
    lng: -3.436,
    divisions: [
      {
        name: 'Greater London',
        lat: 51.5074,
        lng: -0.1278,
        level2Divisions: [
          {
            name: 'City of Westminster',
            localities: ['Soho', 'Mayfair', 'Paddington', 'Victoria', 'Marylebone']
          },
          {
            name: 'Camden',
            localities: ['Camden Town', 'King’s Cross', 'Hampstead', 'Holborn']
          },
          {
            name: 'Kensington and Chelsea',
            localities: ['South Kensington', 'Notting Hill', 'Chelsea', 'Earl’s Court']
          }
        ]
      },
      {
        name: 'Scotland',
        lat: 56.4907,
        lng: -4.2026,
        level2Divisions: [
          {
            name: 'City of Edinburgh',
            localities: ['Old Town', 'New Town', 'Leith', 'Haymarket', 'Morningside']
          },
          {
            name: 'Glasgow City',
            localities: ['City Centre', 'West End', 'Merchant City', 'Southside']
          }
        ]
      }
    ]
  },
  {
    countryCode: 'FR',
    countryName: 'France',
    level1Label: 'Region',
    level2Label: 'Department',
    level3Label: 'Commune / Arrondissement',
    lat: 46.2276,
    lng: 2.2137,
    divisions: [
      {
        name: 'Île-de-France',
        lat: 48.8499,
        lng: 2.637,
        level2Divisions: [
          {
            name: 'Paris (75)',
            localities: ['1st Arr. Louvre', '7th Arr. Eiffel Tower', '8th Arr. Champs-Élysées', '11th Arr. Bastille', '18th Arr. Montmartre']
          },
          {
            name: 'Hauts-de-Seine (92)',
            localities: ['Boulogne-Billancourt', 'Nanterre / La Défense', 'Neuilly-sur-Seine']
          }
        ]
      },
      {
        name: 'Provence-Alpes-Côte d’Azur',
        lat: 43.9352,
        lng: 6.0679,
        level2Divisions: [
          {
            name: 'Bouches-du-Rhône (13)',
            localities: ['Marseille Centre', 'Aix-en-Provence', 'Cassis', 'Arles']
          },
          {
            name: 'Alpes-Maritimes (06)',
            localities: ['Nice Promenade', 'Cannes', 'Antibes', 'Grasse']
          }
        ]
      }
    ]
  },
  {
    countryCode: 'JP',
    countryName: 'Japan',
    level1Label: 'Prefecture',
    level2Label: 'Municipality / City',
    level3Label: 'Ward / District (Chome)',
    lat: 36.2048,
    lng: 138.2529,
    divisions: [
      {
        name: 'Tokyo Metropolis',
        lat: 35.6762,
        lng: 139.6503,
        level2Divisions: [
          {
            name: 'Special Wards (23 Wards)',
            localities: ['Shinjuku', 'Shibuya', 'Chiyoda (Marunouchi)', 'Minato (Roppongi)', 'Ginza (Chuo)', 'Asakusa (Taito)']
          },
          {
            name: 'Tama Area',
            localities: ['Hachioji', 'Tachikawa', 'Mitaka', 'Musashino (Kichijoji)']
          }
        ]
      },
      {
        name: 'Osaka Prefecture',
        lat: 34.6937,
        lng: 135.5023,
        level2Divisions: [
          {
            name: 'Osaka City',
            localities: ['Kita-ku (Umeda)', 'Chuo-ku (Namba/Shinsaibashi)', 'Tennoji-ku', 'Yodogawa-ku']
          }
        ]
      }
    ]
  },
  {
    countryCode: 'DE',
    countryName: 'Germany',
    level1Label: 'Federal State (Bundesland)',
    level2Label: 'District / County (Landkreis)',
    level3Label: 'Municipality / Town (Gemeinde)',
    lat: 51.1657,
    lng: 10.4515,
    divisions: [
      {
        name: 'Bavaria (Bayern)',
        lat: 48.7904,
        lng: 11.4979,
        level2Divisions: [
          {
            name: 'Munich (München Stadt)',
            localities: ['Altstadt-Lehel', 'Schwabing', 'Maxvorstadt', 'Bogenhausen', 'Sendling']
          },
          {
            name: 'Nuremberg (Nürnberg)',
            localities: ['Mitte', 'Gostenhof', 'Langwasser']
          }
        ]
      },
      {
        name: 'Berlin (City State)',
        lat: 52.52,
        lng: 13.405,
        level2Divisions: [
          {
            name: 'Berlin Districts',
            localities: ['Mitte', 'Kreuzberg', 'Charlottenburg', 'Prenzlauer Berg', 'Friedrichshain']
          }
        ]
      }
    ]
  },
  {
    countryCode: 'CA',
    countryName: 'Canada',
    level1Label: 'Province / Territory',
    level2Label: 'Regional Municipality / County',
    level3Label: 'City / Locality',
    lat: 56.1304,
    lng: -106.3468,
    divisions: [
      {
        name: 'Ontario',
        lat: 51.2538,
        lng: -85.3232,
        level2Divisions: [
          {
            name: 'Greater Toronto Area (GTA)',
            localities: ['Downtown Toronto', 'North York', 'Scarborough', 'Mississauga', 'Brampton']
          },
          {
            name: 'Ottawa Regional',
            localities: ['Centretown', 'Kanata', 'Nepean', 'Orleans']
          }
        ]
      },
      {
        name: 'British Columbia',
        lat: 53.7267,
        lng: -127.6476,
        level2Divisions: [
          {
            name: 'Metro Vancouver',
            localities: ['Vancouver Downtown', 'Burnaby', 'Richmond', 'Surrey', 'North Vancouver']
          }
        ]
      }
    ]
  },
  {
    countryCode: 'AU',
    countryName: 'Australia',
    level1Label: 'State / Territory',
    level2Label: 'Local Government Area (LGA)',
    level3Label: 'Suburb / Locality',
    lat: -25.2744,
    lng: 133.7751,
    divisions: [
      {
        name: 'New South Wales',
        lat: -31.8402,
        lng: 145.6128,
        level2Divisions: [
          {
            name: 'City of Sydney & Inner West',
            localities: ['Sydney CBD', 'Surry Hills', 'Newtown', 'Bondi', 'Manly Beach']
          },
          {
            name: 'Western Sydney',
            localities: ['Parramatta', 'Blacktown', 'Penrith', 'Liverpool']
          }
        ]
      },
      {
        name: 'Victoria',
        lat: -37.4713,
        lng: 144.7852,
        level2Divisions: [
          {
            name: 'City of Melbourne',
            localities: ['Melbourne CBD', 'Carlton', 'Southbank', 'St Kilda', 'Docklands']
          }
        ]
      }
    ]
  }
];

export function getIntlCountry(countryCodeOrName: string): IntlCountrySchema | undefined {
  return INTERNATIONAL_COUNTRIES.find(
    c => c.countryCode.toLowerCase() === countryCodeOrName.toLowerCase() ||
         c.countryName.toLowerCase() === countryCodeOrName.toLowerCase()
  );
}
