<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\Cleaner;

class CleanerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        return Inertia::render("cleaners/index", [
            "cleaners" => Cleaner::all(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Cleaner $cleaner): Response
    {
        return Inertia::render("cleaners/show", [
            "cleaner" => $cleaner,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Cleaner $cleaner)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Cleaner $cleaner)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Cleaner $cleaner)
    {
        //
    }
}
