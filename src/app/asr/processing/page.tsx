import React, { Suspense } from "react";
import ProcessingPanel from "@/components/asr/ProcessingPanel";

export default function ProcessingPage() {
    return (
        <main>
            <Suspense fallback={<div className="p-8 text-center">Loading processing panel...</div>}>
                <ProcessingPanel />
            </Suspense>
        </main>
    );
}
