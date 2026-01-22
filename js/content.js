(function () {
  'use strict';

  // Centralized content for VerticalChooser.
  // Loaded as a plain <script> and exposed via window.VerticalChooserContent.

  const rowHeadings = [
    '',
    'COMING SOON',
    'THIS WEEK',
    'THIS WEEKEND',
    'TONIGHT',
    'FOR YOU',
    "CRITICS' PICKS",
    'ROMANTIC',
    'FAMILY TIME',
    'TRENDING',
    "FRIENDS' IDEAS",
    'NEAR YOU',
    'YOUR OLD FAVORITES'
  ];

  const monthAbbr = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  const monthFull = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  // Music title generator sources
  const givenNames = ['Ava','Mia','Noah','Liam','Zoe','Eli','Ivy','Leo','Aria','Milo','Nina','Owen','Jade','Ezra','Sofia','Theo','Maya','Kai','Luna','Nora'];
  const surnames = ['Carter','Nguyen','Patel','Reyes','Kim','Silva','Johnson','Sato','García','Brown','Khan','Miller','Ibrahim','Chen','Santos','Murphy','Park','Singh','Lopez','Rossi'];
  const baseWords = ['Strangers','Silver','Sisters','Banners','Thunder','Hustlers','Runners','Seekers','Rivers','Somersault','Shivers','Wanderers','Afterglow','Spacers','Chargers','Sleepers'];
  const pluralAnimals = ['Wolves','Ravens','Foxes','Owls','Lions','Sharks','Eagles','Serpents','Dragons','Griffins','Unicorns','Stallions','Panthers','Bears','Coyotes'];
  const locations = ['Atlantis','Avalon','Brooklyn','Kyoto','Olympus','Babylon','Reykjavík','Cairo','Marseille','El Dorado','Neptune','Arcadia','The Sahara','Mordor','New Orleans','Venice'];
  const royalTitles = ['King','Queen','Prince','Princess','Duke','Duchess','Emperor','Empress','Baron','Count','Countess'];

  // Sports title generator sources
  const sportsBrands = ['Nike', 'Adidas', 'Puma', 'Under Armour', 'Red Bull', 'Gatorade', 'ESPN', 'Reebok', 'Oakley', 'New Balance'];
  const sportsVenues = [
    'Madison Square Garden',
    'Wembley Stadium',
    'Staples Center',
    'Fenway Park',
    'Yankee Stadium',
    'The O2 Arena',
    'Olympic Stadium',
    'Downtown Arena',
    'Riverside Field',
    'City Sports Complex'
  ];
  const genericSportingEvents = [
    'Basketball Game',
    'Soccer Match',
    'Tennis Tournament',
    'Baseball Game',
    'Hockey Match',
    'Football Game',
    'Marathon',
    'Cycling Race',
    'Swimming Meet',
    'Boxing Match',
    'Golf Tournament',
    'Track & Field Meet'
  ];

  // Romantic row sources
  const romanticVenues = [
    'Rose Garden Conservatory',
    'Skyline Rooftop',
    'Candlelit Atrium',
    'Riverview Promenade',
    'Old Town Cinema',
    'Velvet Lounge',
    'Moonlight Terrace',
    'The Orchid Room',
    'Starlight Pier'
  ];
  const romanticEvents = [
    'Candlelight Dinner',
    'Sunset Picnic',
    'Jazz for Two',
    'Rooftop Dessert Flight',
    'Stargazing Session',
    'Wine & Roses Tasting',
    'Garden Stroll',
    'Late-Night Coffee Date',
    'Couples Dance Lesson'
  ];

  // Family Time row sources
  const familyEvents = [
    { title: 'Puppet Show', subtitle: 'All ages • 45 min', icon: '🧸' },
    { title: 'Story Time', subtitle: 'Ages 3–7 • 30 min', icon: '📚' },
    { title: 'Zoo Adventure', subtitle: 'Family friendly • Outdoors', icon: '🦁' },
    { title: 'Aquarium Visit', subtitle: 'Sharks & rays • Indoors', icon: '🐠' },
    { title: 'Science Center', subtitle: 'Hands-on exhibits • Kids', icon: '🔬' },
    { title: 'Planetarium Show', subtitle: 'Stars & space • Family', icon: '🪐' },
    { title: 'Family Matinee', subtitle: 'Early show • Seats together', icon: '🎟️' },
    { title: 'Kids Workshop', subtitle: 'Make & take • Ages 6–12', icon: '🎨' },
    { title: 'Playground Meetup', subtitle: 'After school • Community', icon: '🛝' }
  ];

  // Paris restaurant collection (50)
  const parisRestaurantNames = [
    'Le Jules Verne',
    'Septime',
    'Le Chateaubriand',
    'Guy Savoy',
    'Pierre Gagnaire',
    "L'Ambroisie",
    'Le Comptoir du Relais',
    'Frenchie',
    'Arpège',
    'Le Cinq',
    "L'Astrance",
    'Clamato',
    'Le Baratin',
    "Chez L'Ami Jean",
    'Bistrot Paul Bert',
    'Le Grand Véfour',
    'Le Train Bleu',
    "L'As du Fallafel",
    'Breizh Café',
    "Le Relais de l'Entrecôte",
    'Le Procope',
    'La Coupole',
    'Bouillon Chartier',
    'Bouillon Pigalle',
    'Le Bistrot du Peintre',
    'Chez Janou',
    'Le Dauphin',
    "Yam'Tcha",
    'Le Mary Celeste',
    'Ober Mamma',
    'East Mamma',
    'Pink Mamma',
    'Holybelly',
    'Café de Flore',
    'Les Deux Magots',
    "Fouquet's",
    'Chez Gladines',
    'Le Petit Cambodge',
    'Chez Fernand Christine',
    'Bofinger',
    'Juveniles Wine Bar',
    'Le Rubis',
    'Terminus Nord',
    "La Tour d'Argent",
    'Le Pré Catelan',
    'Chez Prune',
    'Bistrot des Tournelles',
    'Le Verre Volé',
    'Le Petit Cler',
    'Le Bistrot de la Galette'
  ];
  const parisRestaurantTags = [
    'Bistro', 'Brasserie', 'Wine bar', 'Modern French', 'Café', 'Seafood', 'Steak frites', 'Neighborhood favorite'
  ];
  const parisRestaurants = parisRestaurantNames.map((name) => ({
    title: name,
    subtitle: 'Paris • Restaurant',
    icon: '🍽️',
    imageUrl: ''
  }));

  const parisNeighborhoods = [
    'Le Marais',
    'Saint‑Germain‑des‑Prés',
    'Montmartre',
    'Canal Saint‑Martin',
    'Latin Quarter',
    'Bastille',
    'Opéra',
    'Belleville',
    'Champs‑Élysées',
    'Batignolles'
  ];

  const parisVenuesByType = {
    movie: ['Le Grand Rex', 'MK2 Bibliothèque', 'Forum des images', 'Le Champo', 'Pathé Beaugrenelle'],
    concert: ['L’Olympia', 'Accor Arena', 'Philharmonie de Paris', 'La Cigale', 'Le Trianon', 'Le Bataclan'],
    theatre: ['Théâtre du Châtelet', 'Comédie‑Française', 'Odéon‑Théâtre de l’Europe', 'Théâtre Mogador'],
    museum: ['Musée d’Orsay', 'Musée du Louvre', 'Centre Pompidou', 'Palais de Tokyo', 'Musée de l’Orangerie'],
    sports: ['Parc des Princes', 'Stade de France', 'Roland‑Garros', 'Bercy Arena'],
    kids: ['Jardin d’Acclimatation', 'Cité des sciences', 'Aquarium de Paris', 'Parc Zoologique de Paris'],
    workshop: ['Le Marais Studio', 'Atelier Bastille', 'Canal Craft Lab', 'Left Bank Workshop'],
    class: ['Studio République', 'Saint‑Germain Studio', 'Montmartre Loft', 'Canal Movement Hall'],
    restaurant: ['Rue de Rivoli', 'Rue Oberkampf', 'Rue des Martyrs', 'Rue Mouffetard', 'Avenue de la République']
  };

  // Core category content (kept intentionally smaller; images/hydration can enrich).
  // Movies keep TMDB posters (generally good), others can be hydrated from Commons.
  const movies = [
    { title: 'The Matrix', subtitle: 'Sci‑Fi Action', imageUrl: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg' },
    { title: 'Inception', subtitle: 'Mind‑Bending Thriller', imageUrl: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg' },
    { title: 'The Shawshank Redemption', subtitle: 'Drama Classic', imageUrl: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg' },
    { title: 'Pulp Fiction', subtitle: 'Crime Drama', imageUrl: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg' },
    { title: 'The Dark Knight', subtitle: 'Superhero Epic', imageUrl: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg' },
    { title: 'Fight Club', subtitle: 'Psychological Thriller', imageUrl: 'https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg' },
    { title: 'Forrest Gump', subtitle: 'Drama Comedy', imageUrl: 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg' },
    { title: 'The Godfather', subtitle: 'Crime Epic', imageUrl: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' },
    { title: 'Interstellar', subtitle: 'Space Adventure', imageUrl: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg' },
    { title: 'The Lord of the Rings', subtitle: 'Fantasy Epic', imageUrl: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg' },
    { title: 'Titanic', subtitle: 'Romance Drama', imageUrl: 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg' },
    { title: 'Avatar', subtitle: 'Sci‑Fi Adventure', imageUrl: 'https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg' },
    { title: 'Gladiator', subtitle: 'Historical Epic', imageUrl: 'https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg' },
    { title: 'Whiplash', subtitle: 'Music Drama', imageUrl: 'https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SdLCyuhuaTE.jpg' },
    { title: 'Parasite', subtitle: 'Thriller Drama', imageUrl: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg' },
    { title: 'Mad Max: Fury Road', subtitle: 'Action Adventure', imageUrl: 'https://image.tmdb.org/t/p/w500/hA2ple9q4rMxK8tY9u9NJ9i3tUy.jpg' },
    { title: 'Get Out', subtitle: 'Horror Thriller', imageUrl: 'https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg' },
    { title: 'Blade Runner 2049', subtitle: 'Sci‑Fi Noir', imageUrl: 'https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWj5KwOH9x5QeFZ.jpg' },
    { title: 'The Grand Budapest Hotel', subtitle: 'Comedy Drama', imageUrl: 'https://image.tmdb.org/t/p/w500/eWdyYQlau6ie2ZBacqkeXd9Qmfg.jpg' },
    { title: 'La La Land', subtitle: 'Musical Romance', imageUrl: 'https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg' }
  ];

  const museums = [
    { title: 'Musée d’Orsay', subtitle: 'Impressionists • Paris', icon: '🏛️', imageUrl: '' },
    { title: 'The Met', subtitle: 'Art & History', icon: '🏛️', imageUrl: '' },
    { title: 'Tate Modern', subtitle: 'Contemporary', icon: '🎨', imageUrl: '' },
    { title: 'The Louvre', subtitle: 'Classics', icon: '🖼️', imageUrl: '' },
    { title: 'Natural History Museum', subtitle: 'Science & Nature', icon: '🦕', imageUrl: '' }
  ];

  const concerts = [
    { title: 'Live Set', subtitle: 'Tonight', icon: '🎵', imageUrl: '' },
    { title: 'Club Night', subtitle: 'Late', icon: '🎧', imageUrl: '' },
    { title: 'Jazz Session', subtitle: 'Downtown', icon: '🎷', imageUrl: '' },
    { title: 'Indie Showcase', subtitle: 'All ages', icon: '🎤', imageUrl: '' },
    { title: 'Orchestra', subtitle: 'Philharmonic', icon: '🎻', imageUrl: '' }
  ];

  const theatres = [
    { title: 'Hamlet', subtitle: 'Classic', icon: '🎭', imageUrl: '' },
    { title: 'Wicked', subtitle: 'Musical', icon: '🎭', imageUrl: '' },
    { title: 'Les Misérables', subtitle: 'Musical', icon: '🎭', imageUrl: '' },
    { title: 'Macbeth', subtitle: 'Tragedy', icon: '🎭', imageUrl: '' }
  ];

  const kids = [
    { title: 'Aquarium', subtitle: 'Marine life', icon: '🐠', imageUrl: '' },
    { title: 'Science Center', subtitle: 'Hands‑on', icon: '🔬', imageUrl: '' },
    { title: 'Zoo', subtitle: 'Animals', icon: '🦁', imageUrl: '' }
  ];

  const workshops = [
    { title: 'Pottery Workshop', subtitle: 'Clay & ceramics', icon: '🏺', imageUrl: '' },
    { title: 'Cooking Class', subtitle: 'Culinary skills', icon: '👨‍🍳', imageUrl: '' },
    { title: 'Photography Workshop', subtitle: 'Digital & film', icon: '📷', imageUrl: '' },
    { title: 'Painting Workshop', subtitle: 'Acrylic & watercolor', icon: '🎨', imageUrl: '' }
  ];

  const sports = [
    { title: 'Basketball Game', subtitle: 'Tonight', icon: '🏀', imageUrl: '' },
    { title: 'Soccer Match', subtitle: 'This weekend', icon: '⚽', imageUrl: '' },
    { title: 'Tennis Tournament', subtitle: 'Grand Slam', icon: '🎾', imageUrl: '' },
    { title: 'Marathon', subtitle: 'City course', icon: '🏃', imageUrl: '' },
    { title: 'Boxing Match', subtitle: 'Main event', icon: '🥊', imageUrl: '' }
  ];

  const classes = [
    { title: 'Yoga', subtitle: 'Vinyasa', icon: '🧘', imageUrl: '' },
    { title: 'Language Class', subtitle: 'French basics', icon: '🗣️', imageUrl: '' },
    { title: 'Dance Class', subtitle: 'Beginner', icon: '💃', imageUrl: '' },
    { title: 'Fitness Class', subtitle: 'HIIT', icon: '💪', imageUrl: '' }
  ];

  window.VerticalChooserContent = {
    rowHeadings,
    monthAbbr,
    monthFull,

    givenNames,
    surnames,
    baseWords,
    pluralAnimals,
    locations,
    royalTitles,

    sportsBrands,
    sportsVenues,
    genericSportingEvents,

    romanticVenues,
    romanticEvents,
    familyEvents,

    parisRestaurantNames,
    parisRestaurantTags,
    parisRestaurants,
    parisNeighborhoods,
    parisVenuesByType,

    movies,
    museums,
    concerts,
    theatres,
    kids,
    workshops,
    sports,
    classes
  };
})();

