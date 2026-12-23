import { Head, Link } from "@inertiajs/react";
import resident from "@/routes/resident";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Resident } from "@/types/resident";
import { EyeIcon } from "lucide-react";

type Props = {
    residents: Resident[];
};

export default function ResidentsIndex({ residents }: Props) {
    return (
        <>
            <Head title="Mes résidents" />
            <div className="flex h-full flex-1 py-8 px-16 container mx-auto">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-25">Préfixe</TableHead>
                            <TableHead>Prénom</TableHead>
                            <TableHead>Nom</TableHead>
                            <TableHead>Bâtiment</TableHead>
                            <TableHead>Appartement</TableHead>
                            <TableHead className="text-right">
                                Actions
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {residents.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center text-muted-foreground">
                                    Aucun résident enregistré
                                </TableCell>
                            </TableRow>
                        ) : (
                            residents.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">
                                        {item.prefix}
                                    </TableCell>
                                    <TableCell>{item.firstname}</TableCell>
                                    <TableCell>{item.lastname}</TableCell>
                                    <TableCell>
                                        Bât. n°{item.building}
                                    </TableCell>
                                    <TableCell>
                                        Appt. n°{item.room}
                                    </TableCell>
                                    <TableCell className="flex self-end">
                                        <Link href={resident.show({id: Number(item.id)})} viewTransition>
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

ResidentsIndex.layout = {
    breadcrumbs: [
        {
            title: "Mes résidents",
            href: resident.index(),
        },
    ],
};
