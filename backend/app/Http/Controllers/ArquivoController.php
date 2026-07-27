<?php

namespace App\Http\Controllers;

use App\Models\Arquivo;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ArquivoController extends Controller {
    public function index() {
        $arquivos = Arquivo::all();

        return response()->json($arquivos);
    }

    public function store(Request $request) {
        $request->validate([
            'nome' => [
                'required',
                'string',
                'max:255',
                Rule::unique('arquivos')->where(function ($query) use ($request) {
                    return $query->where('id_pai', $request->id_pai);
                }),
            ],
            'tipo' => 'required|in:arquivo,pasta',
            'conteudo' => 'nullable|string',
            'id_pai' => 'nullable|integer|exists:arquivos,id',
        ]);

        $arquivo = Arquivo::create($request->all());

        return response()->json($arquivo, 201);
    }

    public function show($id) {
        $arquivo = Arquivo::findOrFail($id);

        return response()->json($arquivo);
    }

    public function update (Request $request, $id) {
        $request->validate([
            'nome' => [
                'sometimes',
                'string',
                'max:255',
                Rule::unique('arquivos')->where(function ($query) use ($request) {
                    return $query->where('id_pai', $request->id_pai);
                })->ignore($id),
            ],
            'tipo' => 'sometimes|in:arquivo,pasta',
            'conteudo' => 'nullable|string',
            'id_pai' => 'nullable|integer|exists:arquivos,id',
        ]);

        $arquivo = Arquivo::findOrFail($id);
        $arquivo->update($request->all());

        return response()->json($arquivo);
    }

    public function destroy($id) {
        $arquivo = Arquivo::findOrFail($id);
        $arquivo->delete();

        return response()->json(null, 204);
    }
}
