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
  'Kiwis': '🥝'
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
      { nom: 'Panais', note: '' }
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
      { nom: 'Betteraves', note: 'stockées' }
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
      { nom: 'Rhubarbe', note: 'premières tiges' }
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
      { nom: 'Petits pois', note: 'début' }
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
      { nom: 'Cerises', note: 'précoces' }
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
      { nom: 'Pommes de terre nouvelles', note: '' }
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
      { nom: 'Framboises', note: '' }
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
      { nom: 'Maïs doux', note: '' }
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
      { nom: 'Poires', note: '' }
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
      { nom: 'Carottes', note: 'conservation' }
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
      { nom: 'Kiwis', note: '' }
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
      { nom: 'Pommes', note: 'conservation' }
    ]
  }
};

const seasonLabels = {
  printemps: 'Printemps',
  ete: 'Été',
  automne: 'Automne',
  hiver: 'Hiver'
};
