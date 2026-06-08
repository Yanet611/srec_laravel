<?php

namespace App\Providers;

use App\Models\Convention;
use App\Models\Courrier;
use App\Policies\ConventionPolicy;
use App\Policies\CourrierPolicy;
use Illuminate\Database\Schema\Builder;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        // Fix MySQL < 5.7.7 / MariaDB < 10.2.2 — clé trop longue avec utf8mb4
        Builder::defaultStringLength(191);

        // ── Policies ─────────────────────────────────────────────────────────
        Gate::policy(Courrier::class, CourrierPolicy::class);
        Gate::policy(Convention::class, ConventionPolicy::class);
    }
}
