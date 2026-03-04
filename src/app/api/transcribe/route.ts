import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const targetUrl = 'http://127.0.0.1:8001/transcribe/';

        // Forward the request to the backend with streaming
        const response = await fetch(targetUrl, {
            method: 'POST',
            headers: {
                // Preserving Content-Type is crucial for FormData boundaries
                'Content-Type': req.headers.get('content-type') || '',
            },
            body: req.body,
            // @ts-ignore: Required for streaming bodies in Next.js fetch
            duplex: 'half',
        });

        if (!response.ok) {
            console.error(`Backend API error: ${response.status} ${response.statusText}`);
            return NextResponse.json(
                { status: 'error', message: `Backend error: ${response.statusText}` },
                { status: response.status }
            );
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Proxy error:', error);
        return NextResponse.json(
            { status: 'error', message: 'Internal Server Error during proxy' },
            { status: 500 }
        );
    }
}
