import { Head, Link } from "@inertiajs/react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { EyeIcon } from "lucide-react";
import { Cleaner } from "@/types/cleaner";
import cleaner from "@/routes/cleaner";

type Props = {
    cleaners: Cleaner[];
};

export default function CleanersIndex({ cleaners }: Props) {
    return (
        <>
            <Head title="Mes agents d'entretien" />
            <div className="flex h-full flex-1 py-8 px-16 container mx-auto">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Nom</TableHead>
                            <TableHead className="text-right">
                                Actions
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cleaners.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={2} className="text-center text-muted-foreground">
                                    Aucun agent d'entretien enregistré
                                </TableCell>
                            </TableRow>
                        ) : (
                            cleaners.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">
                                        {item.name}
                                    </TableCell>
                                    <TableCell>
                                        <Link href={cleaner.show({id: Number(item.id)})} viewTransition>
                                            <EyeIcon />
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </>
    );
}

CleanersIndex.layout = {
    breadcrumbs: [
        {
            title: "Mes agents d'entretien",
            href: cleaner.index(),
        },
    ],
};
