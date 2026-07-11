<?php

namespace App\Http\Controllers;

use App\Models\Arquivo;
use Illuminate\Http\Request;

class ArquivoController extends Controller {
    public function index() {
        $arquivos = Arquivo::all();

        return response()->json($arquivos);
    }

    public function store(Request $request) {
        \Log::info('store chamado', $request->all());

        $request->validate([
            'nome' => 'required|string|max:255',
            'tipo' => 'required|in:arquivo,pasta',
            'conteudo' => 'nullable|string',
            'id_pai' => 'nullable|integer|exists:arquivos,id',
        ]);

        \Log::info('validacao passou');

        $arquivo = Arquivo::create($request->all());

        \Log::info('arquivo criado', $arquivo->toArray());

        return response()->json($arquivo, 201);
    }

    public function show($id) {
        $arquivo = Arquivo::findOrFail($id);

        return response()->json($arquivo);
    }

    public function update (Request $request, $id) {
        $request->validate([
            'nome' => 'sometimes|string|max:255',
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
