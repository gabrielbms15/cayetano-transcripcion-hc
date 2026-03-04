import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const targetUrl = 'http://127.0.0.1:8001/analyze/';

        // Data is small JSON, so we can parse and re-stringify or just forward
        // But since we want to be safe with streaming not needed for small JSON but good for consistency
        // Actually, for analysis input is JSON segments, response is JSON. 
        // We can just use standard fetch forwarding.

        // However, req.body is a ReadableStream. Passing it directly works best for proxies.

        const response = await fetch(targetUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: req.body,
            // @ts-ignore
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
