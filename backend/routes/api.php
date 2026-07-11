<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\ArquivoController;

Route::apiResource('tasks', TaskController::class);
Route::apiResource('arquivos', ArquivoController::class);
