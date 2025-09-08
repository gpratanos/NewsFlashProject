
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { format, parseISO } from 'date-fns';
import { el } from 'date-fns/locale';
import { getArticles } from '@/lib/news-data';

export default async function AdminArticlesPage() {
    const articles = await getArticles();
    
    return (
        <Card>
            <CardHeader>
                <CardTitle>Όλα τα Άρθρα</CardTitle>
                <CardDescription>
                    Μια λίστα με όλα τα άρθρα από τις πηγές σας.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Τίτλος</TableHead>
                            <TableHead className="hidden md:table-cell">Κατηγορία</TableHead>
                            <TableHead className="hidden lg:table-cell">Ημερομηνία</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {articles.map((article) => (
                        <TableRow key={article.id}>
                            <TableCell className="font-medium">{article.title}</TableCell>
                            <TableCell className="hidden md:table-cell">
                                <Badge variant="outline">{article.category}</Badge>
                            </TableCell>
                            <TableCell className="hidden lg:table-cell">
                                {format(parseISO(article.publicationDate), 'd MMMM yyyy', { locale: el })}
                            </TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
