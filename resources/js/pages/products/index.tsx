import { Head, Link } from "@inertiajs/react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { EyeIcon, PencilIcon } from "lucide-react";
import { Product } from "@/types/product";
import product from "@/routes/product";

type Props = {
    products: Product[];
};

export default function ProductsIndex({ products }: Props) {
    return (
        <>
            <Head title="Mes produits" />
            <div className="flex h-full flex-1 py-8 px-16 container mx-auto">
                <Table hoverable>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-50">Code</TableHead>
                            <TableHead>Libellé</TableHead>
                            <TableHead>Prix</TableHead>
                            <TableHead className="text-right">
                                Actions
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {products.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={4}
                                    className="text-center text-muted-foreground"
                                >
                                    Aucun produit enregistré
                                </TableCell>
                            </TableRow>
                        ) : (
                            products.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">
                                        {item.code}
                                    </TableCell>
                                    <TableCell>{item.libelle}</TableCell>
                                    <TableCell>
                                        {Intl.NumberFormat("fr-FR", {
                                            currency: "EUR",
                                            style: "currency",
                                        }).format(item.price / 100)}
                                    </TableCell>
                                    <TableCell>
                                        <Link href={product.edit({id: Number(item.id)})}>
                                            <PencilIcon />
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

ProductsIndex.layout = {
    breadcrumbs: [
        {
            title: "Mes produits",
            href: product.index(),
        },
    ],
};
