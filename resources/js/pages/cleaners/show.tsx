import { Head } from "@inertiajs/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { FileDown, PlusIcon, UserRound } from "lucide-react";
import {
    DataList,
    DataListItem,
    DataListItemLabel,
    DataListItemValue,
} from "@/components/ui/data-list";
import { Cleaner } from "@/types/cleaner";
import cleaner from "@/routes/cleaner";
import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Props = {
    cleaner: Cleaner;
};

export default function CleanerShow({ cleaner }: Props) {
    const data = [
        { label: "Bâtiment", value: "1" },
        { label: "Appartement", value: "2" },
    ];

    return (
        <>
            <Head title={cleaner.name} />

            <div className="container mx-auto flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-4">
                        <Avatar className="size-14 border shadow-sm">
                            <AvatarImage src="" alt={cleaner.name} />
                            <AvatarFallback className="bg-primary/5 text-primary font-semibold">
                                {cleaner.name[0] || (
                                    <UserRound className="size-5" />
                                )}
                            </AvatarFallback>
                        </Avatar>

                        <div className="space-y-1">
                            <h1 className="text-2xl font-semibold tracking-tight">
                                {cleaner.name}
                            </h1>
                            <p className="text-sm text-muted-foreground">
                                Fiche agent d'entretien
                            </p>
                        </div>
                    </div>

                    <Button variant="outline" size="sm">
                        <PlusIcon className="mr-2 size-4" />
                        Ajouter des congés
                    </Button>
                </div>

                {/* Content */}
                <div className="grid grid-cols-[1fr_250px] gap-3 items-start">
                    <div className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>
                                    Liste des congés
                                </CardTitle>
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
                                      <TableHead className="w-25">Invoice</TableHead>
                                      <TableHead>Status</TableHead>
                                      <TableHead>Method</TableHead>
                                      <TableHead className="text-right">Amount</TableHead>
                                    </TableRow>
                                  </TableHeader>
                                  <TableBody>
                                    <TableRow>
                                      <TableCell className="font-medium">INV001</TableCell>
                                      <TableCell>Paid</TableCell>
                                      <TableCell>Credit Card</TableCell>
                                      <TableCell className="text-right">$250.00</TableCell>
                                    </TableRow>
                                  </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </div>
                    <Card>
                        <CardContent>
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
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

CleanerShow.layout = {
    breadcrumbs: [
        {
            title: "Mes agents d'entretien",
            href: cleaner.index(),
        },
        {
            title: "Fiche agent d'entretient",
            href: "#",
        },
    ],
};
