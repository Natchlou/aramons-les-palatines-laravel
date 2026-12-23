import { Head } from "@inertiajs/react";
import resident from "@/routes/resident";
import { Resident } from "@/types/resident";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Button } from "@/components/ui/button";
import { FileDown, PlusIcon, UserRound } from "lucide-react";
import {
    DataList,
    DataListItem,
    DataListItemLabel,
    DataListItemValue,
} from "@/components/ui/data-list";
import {
    Card,
    CardAction,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

type Props = {
    resident: Resident;
};

export default function ResidentsIndex({ resident }: Props) {
    const fullname = [resident.prefix, resident.firstname, resident.lastname]
        .filter(Boolean)
        .join(" ");

    const initials = `${resident.firstname?.[0] ?? ""}${resident.lastname?.[0] ?? ""}`;

    const data = [
        { label: "Bâtiment", value: resident.building },
        { label: "Appartement", value: resident.room },
    ];

    return (
        <>
            <Head title={fullname} />

            <div className="container mx-auto flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-4">
                        <Avatar className="size-14 border shadow-sm">
                            <AvatarImage src={resident.prefix == 'M' ? '/avatars/avatar-homme.svg' : '/avatars/avatar-femme.svg'} alt={fullname} />
                            <AvatarFallback className="bg-primary/5 text-primary font-semibold">
                                {initials || <UserRound className="size-5" />}
                            </AvatarFallback>
                        </Avatar>

                        <div className="space-y-1">
                            <h1 className="text-2xl font-semibold tracking-tight">
                                {fullname}
                            </h1>
                            <p className="text-sm text-muted-foreground">
                                Fiche résident
                            </p>
                        </div>
                    </div>

                    <Button variant="outline" size="sm">
                        <FileDown className="mr-2 size-4" />
                        Exporter en PDF
                    </Button>
                </div>

                {/* Content */}
                <div className="grid grid-cols-[1fr_250px] gap-3 items-start">
                    <Card>
                        <CardHeader>
                            <CardTitle>Liste des ménages récents</CardTitle>
                            <CardAction>
                                <Button variant="outline" size="sm">
                                    <PlusIcon className="mr-2 size-4" />
                                    Ajouter des congés
                                </Button>
                            </CardAction>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>
                                            Date
                                        </TableHead>
                                        <TableHead>Heure</TableHead>
                                        <TableHead>Effectué par</TableHead>
                                        <TableHead className="text-right">
                                            Actions
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    <TableRow>
                                        <TableCell className="font-medium">
                                            Jeudi 17 déc.
                                        </TableCell>
                                        <TableCell>10h00</TableCell>
                                        <TableCell>
                                            <Badge variant={"secondary"}>Christelle</Badge>
                                        </TableCell>
                                        <TableCell className="text-right">

                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                    <div className="rounded-xl border bg-card p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <DataList orientation="vertical">
                                {data.map((item) => (
                                    <DataListItem key={item.label}>
                                        <DataListItemLabel>
                                            {item.label}
                                        </DataListItemLabel>
                                        <DataListItemValue>
                                            {item.value}
                                        </DataListItemValue>
                                    </DataListItem>
                                ))}
                            </DataList>
                        </div>
                    </div>
                </div>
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
        {
            title: "Fiche résident",
            href: "#",
        },
    ],
};
