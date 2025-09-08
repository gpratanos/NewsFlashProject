
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getArticles } from "@/lib/news-data";

export default async function AdminDashboard() {
  const articles = await getArticles();
  const totalArticles = articles.length;

  return (
    <div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Σύνολο Άρθρων</CardTitle>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        className="h-4 w-4 text-muted-foreground"
                    >
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                    </svg>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{totalArticles}</div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Αποθηκευμένα Άρθρα</CardTitle>
                     <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        className="h-4 w-4 text-muted-foreground"
                    >
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
                    </svg>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">N/A</div>
                    <p className="text-xs text-muted-foreground">
                        Αυτή η μέτρηση είναι διαθέσιμη μόνο στον client.
                    </p>
                </CardContent>
            </Card>
        </div>
        <div className="mt-8">
            <Card>
                <CardHeader>
                    <CardTitle>Καλώς ήρθατε στον Πίνακα Ελέγχou</CardTitle>
                    <CardDescription>Από εδώ μπορείτε να διαχειριστείτε το περιεχόμενο του ιστοτόπου σας.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Χρησιμοποιήστε την πλευρική μπάρα πλοήγησης για να ξεκινήσετε.</p>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
