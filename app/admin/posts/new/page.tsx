"use client";

import React from "react";
import { useRouter } from "next/navigation";
import PostForm from "../post-form";
import { BlogPost } from "../../../data/blog";

export default function NewPostPage() {
    const router = useRouter();

    const handleSave = (data: BlogPost) => {
        // In a real app, you'd send this to an API
        console.log("Saving new post:", data);
        alert("Post created successfully! (Mocked)");
        router.push("/admin/posts");
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Create New Post</h1>
                <p className="text-gray-500 mt-1">Draft your next story or interview.</p>
            </div>

            <PostForm
                title="Post Details"
                onSave={handleSave}
                onCancel={() => router.push("/admin/posts")}
            />
        </div>
    );
}
