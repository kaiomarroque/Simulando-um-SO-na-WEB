<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::table('arquivos', function (Blueprint $table) {
            $table->dropForeign(['id_pai']);

            $table->foreign('id_pai')
                ->references('id')
                ->on('arquivos')
                ->onDelete('cascade');
        });
    }
    public function down(): void {
        Schema::table('arquivos', function (Blueprint $table) {
            $table->dropForeign(['id_pai']);

            $table->foreign('id_pai')
                  ->references('id')
                  ->on('arquivos')
                  ->nullOnDelete();
        });
    }
};
