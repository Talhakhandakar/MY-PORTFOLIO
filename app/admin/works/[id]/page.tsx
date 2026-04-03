"use client";

import React from "react";
import { useRouter, useParams } from "next/navigation";
import WorkForm from "../work-form";
import { worksData } from "../../../data/works";

export default function EditWorkPage() {
    const router = useRouter();
    const params = useParams();
    const id = params.id as string;

    const work = worksData.find(w => w.id === id);

    const handleSave = (data: any) => {
        // In a real app, you'd send this to an API
        console.log("Updating work:", data);
        alert("Work updated successfully! (Mocked)");
        router.push("/admin/works");
    };

    if (!work) {
        return (
            <div className="py-20 flex flex-col items-center justify-center text-gray-400 gap-4">
                <h2 className="text-2xl font-bold text-gray-900">Work not found</h2>
                <p>The project you are trying to edit does not exist.</p>
                <button
                    onClick={() => router.push("/admin/works")}
                    className="text-teal-600 font-bold hover:underline"
                >
                    Back to Works
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Edit Work</h1>
                <p className="text-gray-500 mt-1">Update your project details and presentation.</p>
            </div>

            <WorkForm
                title="Edit Project Details"
                initialData={work}
                onSave={handleSave}
                onCancel={() => router.push("/admin/works")}
            />
        </div>
    );
}
