<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        return Inertia::render("products/index", [
            "products" => Product::query()->latest()->orderBy('code')->get(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render("products/form");
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            "libelle" => ["required", "string", "max:255"],
            "code" => ["required", "string", "max:50", "unique:products,code"],
            "price" => ["required", "integer", "min:0"],
        ]);

        Product::create($validated);

        return to_route("product.index")->with(
            "success",
            "Produit créé avec succès.",
        );
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product): Response
    {
        return Inertia::render("products/form", [
            "product" => $product,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product): RedirectResponse
    {
        $validated = $request->validate([
            "libelle" => ["required", "string", "max:255"],
            "code" => [
                "required",
                "string",
                "max:50",
                Rule::unique("products", "code")->ignore($product->id),
            ],
            "price" => ["required", "integer", "min:0"],
        ]);

        $product->update($validated);

        return to_route("product.index")->with(
            "success",
            "Produit modifié avec succès.",
        );
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product): RedirectResponse
    {
        $product->delete();

        return to_route("product.index")->with(
            "success",
            "Produit supprimé avec succès.",
        );
    }
}
