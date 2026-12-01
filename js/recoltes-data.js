// Harvest calendar data shared by calendrier-recoltes.html and the home page carousel.
// Icons for each kind of harvest
const icons = {
  'Poireaux': '🥬',
  'Choux (tous types)': '🥬',
  'Choux': '🥬',
  'Mâche': '🥗',
  'Épinards d\'hiver': '🥬',
  'Épinards': '🥬',
  'Topinambours': '🥔',
  'Panais': '🥕',
  'Carottes de conservation': '🥕',
  'Carottes': '🥕',
  'Betteraves': '🫐',
  'Laitues de printemps': '🥬',
  'Laitues': '🥬',
  'Radis': '🔴',
  'Oseille': '🌿',
  'Ciboulette': '🌿',
  'Rhubarbe': '🌿',
  'Asperges': '🌱',
  'Roquette': '🥬',
  'Petits pois': '🫛',
  'Fèves': '🫘',
  'Fraises': '🍓',
  'Cerises': '🍒',
  'Courgettes': '🥒',
  'Tomates': '🍅',
  'Pommes de terre nouvelles': '🥔',
  'Aubergines': '🍆',
  'Poivrons': '🫑',
  'Haricots verts': '🫛',
  'Abricots': '🍑',
  'Framboises': '🫐',
  'Melons': '🍈',
  'Pastèques': '🍉',
  'Pêches': '🍑',
  'Prunes': '🟣',
  'Maïs doux': '🌽',
  'Courges': '🎃',
  'Raisins': '🍇',
  'Figues': '🫐',
  'Pommes': '🍎',
  'Poires': '🍐',
  'Châtaignes': '🌰',
  'Noix': '🥜',
  'Navets': '🫚',
  'Kiwis': '🥝',
  'Ortie': '🌿',
  'Pissenlit': '🌼',
  'Plantain lancéolé': '🌿',
  'Plantain majeur': '🌿',
  'Tilleul': '🌸',
  'Reine-des-prés': '🌼',
  'Berce commune': '🌿',
  'Amarante': '🌾',
  'Prunelle': '🫐'
};

// Harvest calendar data
const calendar = {
  1: {
    nom: 'Janvier',
    saison: 'hiver',
    recoltes: [
      { nom: 'Poireaux', note: 'dernières récoltes' },
      { nom: 'Choux (tous types)', note: 'chou de Bruxelles, chou frisé' },
      { nom: 'Mâche', note: '' },
      { nom: 'Épinards d\'hiver', note: '' },
      { nom: 'Topinambours', note: '' },
      { nom: 'Panais', note: '' },
      { nom: 'Pissenlit', note: 'sauvage · rosettes de feuilles' }
    ]
  },
  2: {
    nom: 'Février',
    saison: 'hiver',
    recoltes: [
      { nom: 'Poireaux', note: 'fin de récolte' },
      { nom: 'Choux', note: 'chou de Bruxelles' },
      { nom: 'Mâche', note: '' },
      { nom: 'Épinards', note: '' },
      { nom: 'Carottes de conservation', note: '' },
      { nom: 'Betteraves', note: 'stockées' },
      { nom: 'Pissenlit', note: 'sauvage · feuilles tendres' },
      { nom: 'Ortie', note: 'sauvage · premières pousses si doux' }
    ]
  },
  3: {
    nom: 'Mars',
    saison: 'printemps',
    recoltes: [
      { nom: 'Épinards', note: 'premières pousses' },
      { nom: 'Laitues de printemps', note: '' },
      { nom: 'Radis', note: 'sous abri' },
      { nom: 'Oseille', note: '' },
      { nom: 'Ciboulette', note: 'reprend' },
      { nom: 'Rhubarbe', note: 'premières tiges' },
      { nom: 'Ortie', note: 'sauvage · jeunes pousses' },
      { nom: 'Pissenlit', note: 'sauvage · feuilles avant la floraison' },
      { nom: 'Plantain lancéolé', note: 'sauvage · jeunes feuilles' },
      { nom: 'Berce commune', note: 'sauvage · jeunes pousses · voir la prudence' }
    ]
  },
  4: {
    nom: 'Avril',
    saison: 'printemps',
    recoltes: [
      { nom: 'Asperges', note: 'pic de saison' },
      { nom: 'Radis', note: '' },
      { nom: 'Laitues', note: '' },
      { nom: 'Épinards', note: '' },
      { nom: 'Roquette', note: '' },
      { nom: 'Petits pois', note: 'début' },
      { nom: 'Ortie', note: 'sauvage · sommités tendres' },
      { nom: 'Plantain majeur', note: 'sauvage · jeunes feuilles' },
      { nom: 'Plantain lancéolé', note: 'sauvage · jeunes feuilles' },
      { nom: 'Tilleul', note: 'sauvage · jeunes feuilles' },
      { nom: 'Berce commune', note: 'sauvage · jeunes pousses · voir la prudence' }
    ]
  },
  5: {
    nom: 'Mai',
    saison: 'printemps',
    recoltes: [
      { nom: 'Petits pois', note: '' },
      { nom: 'Fèves', note: '' },
      { nom: 'Laitues', note: '' },
      { nom: 'Radis', note: '' },
      { nom: 'Fraises', note: 'début' },
      { nom: 'Cerises', note: 'précoces' },
      { nom: 'Ortie', note: 'sauvage · avant la floraison' },
      { nom: 'Plantain lancéolé', note: 'sauvage · feuilles, boutons floraux' },
      { nom: 'Tilleul', note: 'sauvage · jeunes feuilles, début des fleurs' }
    ]
  },
  6: {
    nom: 'Juin',
    saison: 'ete',
    recoltes: [
      { nom: 'Fraises', note: 'pleine saison' },
      { nom: 'Cerises', note: '' },
      { nom: 'Petits pois', note: '' },
      { nom: 'Courgettes', note: 'début' },
      { nom: 'Tomates', note: 'premières' },
      { nom: 'Pommes de terre nouvelles', note: '' },
      { nom: 'Tilleul', note: 'sauvage · fleurs (avec la bractée)' },
      { nom: 'Reine-des-prés', note: 'sauvage · fleurs' },
      { nom: 'Plantain majeur', note: 'sauvage · feuilles, graines' }
    ]
  },
  7: {
    nom: 'Juillet',
    saison: 'ete',
    recoltes: [
      { nom: 'Tomates', note: 'abondance' },
      { nom: 'Courgettes', note: '' },
      { nom: 'Aubergines', note: '' },
      { nom: 'Poivrons', note: '' },
      { nom: 'Haricots verts', note: '' },
      { nom: 'Abricots', note: '' },
      { nom: 'Framboises', note: '' },
      { nom: 'Reine-des-prés', note: 'sauvage · fleurs' },
      { nom: 'Amarante', note: 'sauvage · jeunes feuilles' }
    ]
  },
  8: {
    nom: 'Août',
    saison: 'ete',
    recoltes: [
      { nom: 'Tomates', note: 'pic' },
      { nom: 'Courgettes', note: '' },
      { nom: 'Melons', note: '' },
      { nom: 'Pastèques', note: '' },
      { nom: 'Pêches', note: '' },
      { nom: 'Prunes', note: '' },
      { nom: 'Maïs doux', note: '' },
      { nom: 'Amarante', note: 'sauvage · feuilles et premières graines' },
      { nom: 'Ortie', note: 'sauvage · graines' },
      { nom: 'Plantain lancéolé', note: 'sauvage · graines' }
    ]
  },
  9: {
    nom: 'Septembre',
    saison: 'automne',
    recoltes: [
      { nom: 'Tomates', note: 'fin de saison' },
      { nom: 'Courges', note: 'butternut, potimarrons' },
      { nom: 'Raisins', note: '' },
      { nom: 'Figues', note: '' },
      { nom: 'Pommes', note: 'début' },
      { nom: 'Poires', note: '' },
      { nom: 'Amarante', note: 'sauvage · graines' },
      { nom: 'Ortie', note: 'sauvage · graines' },
      { nom: 'Berce commune', note: 'sauvage · graines, en épice · voir la prudence' }
    ]
  },
  10: {
    nom: 'Octobre',
    saison: 'automne',
    recoltes: [
      { nom: 'Courges', note: 'toutes variétés' },
      { nom: 'Pommes', note: 'pic' },
      { nom: 'Poires', note: '' },
      { nom: 'Châtaignes', note: '' },
      { nom: 'Noix', note: '' },
      { nom: 'Carottes', note: 'conservation' },
      { nom: 'Prunelle', note: 'sauvage · après les premières gelées' },
      { nom: 'Berce commune', note: 'sauvage · graines, en épice · voir la prudence' }
    ]
  },
  11: {
    nom: 'Novembre',
    saison: 'automne',
    recoltes: [
      { nom: 'Courges', note: 'dernières' },
      { nom: 'Choux', note: 'tous types' },
      { nom: 'Poireaux', note: 'début' },
      { nom: 'Betteraves', note: '' },
      { nom: 'Navets', note: '' },
      { nom: 'Kiwis', note: '' },
      { nom: 'Prunelle', note: 'sauvage · après les gelées' }
    ]
  },
  12: {
    nom: 'Décembre',
    saison: 'hiver',
    recoltes: [
      { nom: 'Poireaux', note: '' },
      { nom: 'Choux', note: 'chou de Bruxelles, chou frisé' },
      { nom: 'Mâche', note: '' },
      { nom: 'Épinards d\'hiver', note: '' },
      { nom: 'Carottes', note: 'stockées' },
      { nom: 'Pommes', note: 'conservation' },
      { nom: 'Prunelle', note: 'sauvage · fin de saison' },
      { nom: 'Pissenlit', note: 'sauvage · rosettes de feuilles' }
    ]
  }
};

const seasonLabels = {
  printemps: 'Printemps',
  ete: 'Été',
  automne: 'Automne',
  hiver: 'Hiver'
};
