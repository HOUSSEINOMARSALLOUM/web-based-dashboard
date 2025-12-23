import { NextResponse } from 'next/server';

export async function GET() {
    // Simulate heavy computation
    await new Promise(resolve => setTimeout(resolve, 200));

    const stats = {
        total_interactions: 45204,
        active_sessions: 34,
        average_response_time: 124, // ms
        uptime: "99.98%",
        daily_volume: [
            { time: '00:00', interactions: 120 },
            { time: '04:00', interactions: 80 },
            { time: '08:00', interactions: 450 },
            { time: '12:00', interactions: 980 },
            { time: '16:00', interactions: 850 },
            { time: '20:00', interactions: 340 },
        ]
    };

    return NextResponse.json({
        success: true,
        data: stats
    });
}
