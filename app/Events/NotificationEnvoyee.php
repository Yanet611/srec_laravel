<?php

namespace App\Events;

use App\Models\NotificationSrec;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class NotificationEnvoyee implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public NotificationSrec $notification;

    /**
     * Create a new event instance.
     */
    public function __construct(NotificationSrec $notification)
    {
        $this->notification = $notification;
    }

    /**
     * Get the channels the event should broadcast on.
     *
     * @return array<int, \Illuminate\Broadcasting\Channel>
     */
    public function broadcastOn(): array
    {
        return [
            new PrivateChannel('user.' . $this->notification->destinataire_id),
        ];
    }

    /**
     * Get the data to broadcast.
     *
     * @return array<string, mixed>
     */
    public function broadcastWith(): array
    {
        return [
            'notification' => [
                'id'              => $this->notification->id,
                'destinataire_id' => $this->notification->destinataire_id,
                'titre'           => $this->notification->titre,
                'message'         => $this->notification->message,
                'type'            => $this->notification->type,
                'priorite'        => $this->notification->priorite,
                'lue'             => $this->notification->lue,
                'created_at'      => $this->notification->created_at?->toIso8601String(),
            ]
        ];
    }
}
