<?php

namespace App\Http\Controllers;

use App\Http\Resources\NotificationResource;
use App\Models\NotificationSrec;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NotificationController extends Controller
{
    public function showAll(Request $request): Response
    {
        $notifs = $request->user()->notifications()->paginate(15);

        return Inertia::render('Notifications/Index', [
            'notifications' => NotificationResource::collection($notifs),
        ]);
    }

    public function index(Request $request): JsonResponse
    {
        $notifs = $request->user()->notifications()
            ->latest('created_at')
            ->take(20)
            ->get();

        return response()->json([
            'notifications' => NotificationResource::collection($notifs),
            'non_lues'      => $request->user()->notificationsNonLues()->count(),
        ]);
    }

    public function marquerLue(NotificationSrec $notification): JsonResponse
    {
        // Sécurité : seul le destinataire peut marquer sa propre notification
        abort_if($notification->destinataire_id !== auth()->id(), 403);

        $notification->marquerLue();

        return response()->json(['success' => true]);
    }

    public function marquerToutesLues(Request $request): JsonResponse
    {
        $request->user()->notificationsNonLues()->update([
            'lue'    => true,
            'lue_le' => now(),
        ]);

        return response()->json(['success' => true]);
    }
}
