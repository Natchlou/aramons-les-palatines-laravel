
import { Head, useForm } from "@inertiajs/react";
import { Product } from "@/types/product";
import { update, store, index } from "@/routes/product";
import {
    Field,
    FieldError,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Props = {
    product?: Product;
};

type ProductFormData = {
    libelle: string;
    code: string;
    price: number;
};

export default function ProductsForm({ product }: Props) {
    const isEditing = !!product;

    const { data, setData, errors, processing, submit, transform } =
        useForm<ProductFormData>({
            libelle: product?.libelle ?? "",
            code: product?.code ?? "",
            price: (product?.price ?? 0) / 100,
        });

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        transform((data) => ({
            ...data,
            price: Math.round(data.price * 100),
        }));

        if (isEditing) {
            submit("put", update(Number(product.id)).url, {
                preserveScroll: true,
            });
        } else {
            submit("post", store().url, {
                preserveScroll: true,
            });
        }
    }

    return (
        <>
            <Head title={isEditing ? "Modifier un produit" : "Créer un produit"} />

            <div className="container mx-auto flex h-full flex-1 flex-col space-y-6 px-16 py-8">
                <div>
                    <h1 className="text-2xl font-semibold">
                        {isEditing ? "Modification" : "Création"}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        {isEditing
                            ? "Modifiez les informations de votre produit."
                            : "Renseignez les informations de votre nouveau produit."}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="max-w-xl space-y-6">
                    <div className="space-y-4">
                        <Field>
                            <FieldLabel htmlFor="libelle">Libellé</FieldLabel>
                            <Input
                                id="libelle"
                                value={data.libelle}
                                onChange={(e) => setData("libelle", e.target.value)}
                                autoComplete="off"
                                aria-invalid={!!errors.libelle}
                            />
                            <FieldError>{errors.libelle}</FieldError>
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="code">Code</FieldLabel>
                            <Input
                                id="code"
                                value={data.code}
                                onChange={(e) => setData("code", e.target.value)}
                                autoComplete="off"
                                aria-invalid={!!errors.code}
                            />
                            <FieldError>{errors.code}</FieldError>
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="price">Prix unitaire</FieldLabel>
                            <div className="relative">
                                <Input
                                    id="price"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={data.price}
                                    onChange={(e) =>
                                        setData("price", Number(e.target.value))
                                    }
                                    placeholder="0.00"
                                    className="pr-10"
                                    aria-invalid={!!errors.price}
                                />
                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                                    €
                                </span>
                            </div>
                            <FieldError>{errors.price}</FieldError>
                        </Field>
                    </div>

                    <div className="flex justify-between">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => window.history.back()}
                        >
                            Annuler
                        </Button>

                        <Button type="submit" disabled={processing}>
                            {processing
                                ? "Enregistrement..."
                                : isEditing
                                  ? "Enregistrer les modifications"
                                  : "Créer le produit"}
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

ProductsForm.layout = {
    breadcrumbs: [
        {
            title: "Mes produits",
            href: index(),
        },
        {
            title: "Modifier",
        },
    ],
};
