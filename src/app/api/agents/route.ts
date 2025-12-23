import { NextResponse } from 'next/server';

// Mock database
let agents = [
    { id: '1', name: 'SupportBot', model: 'gpt-4', status: 'active', created_at: new Date().toISOString() },
    { id: '2', name: 'AnalystPro', model: 'claude-3-opus', status: 'idle', created_at: new Date().toISOString() },
];

export async function GET() {
    // Simulate latency
    await new Promise(resolve => setTimeout(resolve, 100));

    return NextResponse.json({
        success: true,
        data: agents
    });
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Simple validation
        if (!body.name || !body.model) {
            return NextResponse.json(
                { success: false, error: 'Missing required fields: name, model' },
                { status: 400 }
            );
        }

        const newAgent = {
            id: Math.random().toString(36).substring(7),
            name: body.name,
            model: body.model,
            status: 'idle',
            created_at: new Date().toISOString(),
        };

        agents.push(newAgent);

        return NextResponse.json({
            success: true,
            data: newAgent
        }, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Invalid JSON' },
            { status: 400 }
        );
    }
}
