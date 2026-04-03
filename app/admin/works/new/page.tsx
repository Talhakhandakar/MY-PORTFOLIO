"use client";

import React from "react";
import { useRouter } from "next/navigation";
import WorkForm from "../work-form";
import { Work } from "../../../data/works";

export default function NewWorkPage() {
    const router = useRouter();

    const handleSave = (data: Work) => {
        // In a real app, you'd send this to an API
        console.log("Saving new work:", data);
        alert("Work created successfully! (Mocked)");
        router.push("/admin/works");
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Add New Work</h1>
                <p className="text-gray-500 mt-1">Showcase your latest project to the world.</p>
            </div>

            <WorkForm
                title="Project Details"
                onSave={handleSave}
                onCancel={() => router.push("/admin/works")}
            />
        </div>
    );
}
