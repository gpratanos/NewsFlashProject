

export const categories = [
  { name: 'ΠΟΛΙΤΙΚΗ', slug: 'politiki', color: 'hsl(220, 60%, 92%)' },
  { name: 'ΚΟΙΝΩΝΙΑ', slug: 'koinonia', color: 'hsl(35, 60%, 92%)' },
  { name: 'ΔΙΕΘΝΗ', slug: 'diethni', color: 'hsl(120, 60%, 92%)' },
  { name: 'ΟΙΚΟΝΟΜΙΑ', slug: 'oikonomia', color: 'hsl(220, 10%, 85%)' },
  { name: 'POP CULTURE', slug: 'pop-culture', color: 'hsl(320, 60%, 92%)' },
  { name: 'ΑΘΛΗΤΙΚΑ', slug: 'athlitika', color: 'hsl(0, 60%, 92%)' },
  { name: 'SHOWBIZ', slug: 'showbiz', color: 'hsl(280, 60%, 92%)' },
  { name: 'ΕΥΕΞΙΑ', slug: 'evexia', color: 'hsl(170, 60%, 92%)' },
  { name: 'TECH', slug: 'tech', color: 'hsl(200, 60%, 92%)' },
  { name: 'ΑΠΟΨΕΙΣ', slug: 'apopsis', color: 'hsl(0, 0%, 92%)' },
  { name: 'ΠΡΟΓΝΩΣΤΙΚΑ ΒΕΤ', slug: 'prognostika-bet', color: 'hsl(80, 60%, 92%)' },
  { name: 'ΚΑΙΡΟΣ', slug: '/weather', color: 'hsl(340, 80%, 90%)' },
];

export const categoryDisplay: { [key: string]: string } = Object.fromEntries(
    categories.map(cat => [cat.name, cat.name])
);

