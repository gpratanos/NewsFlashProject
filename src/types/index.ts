export interface Article {
  id: string;
  title: string;
  category: 'ΠΟΛΙΤΙΚΗ' | 'ΚΟΙΝΩΝΙΑ' | 'POP CULTURE' | 'SHOWBIZ' | 'ΑΘΛΗΤΙΚΑ' | 'ΔΙΕΘΝΗ' | 'ΕΥΕΞΙΑ' | 'TECH' | 'ΑΠΟΨΕΙΣ' | 'ΕΠΙΧΕΙΡΗΣΕΙΣ' | 'ΚΑΙΡΟΣ' | 'ΟΙΚΟΝΟΜΙΑ' | string;
  imageUrl: string;
  dataAiHint: string;
  content: string;
  author: string;
  publicationDate: string;
  sourceUrl: string;
  sourceName: string;
}
