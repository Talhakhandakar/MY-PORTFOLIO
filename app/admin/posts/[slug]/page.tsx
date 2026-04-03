"use client";

import React from "react";
import { useRouter, useParams } from "next/navigation";
import PostForm from "../post-form";
import { blogPosts } from "../../../data/blog";

export default function EditPostPage() {
    const router = useRouter();
    const params = useParams();
    const slug = params.slug as string;

    const post = blogPosts.find(p => p.slug === slug);

    const handleSave = (data: any) => {
        // In a real app, you'd send this to an API
        console.log("Updating post:", data);
        alert("Post updated successfully! (Mocked)");
        router.push("/admin/posts");
    };

    if (!post) {
        return (
            <div className="py-20 flex flex-col items-center justify-center text-gray-400 gap-4">
                <h2 className="text-2xl font-bold text-gray-900">Post not found</h2>
                <p>The post you are trying to edit does not exist.</p>
                <button
                    onClick={() => router.push("/admin/posts")}
                    className="text-teal-600 font-bold hover:underline"
                >
                    Back to Posts
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Edit Post</h1>
                <p className="text-gray-500 mt-1">Refine your content and details.</p>
            </div>

            <PostForm
                title="Edit Post Details"
                initialData={post}
                onSave={handleSave}
                onCancel={() => router.push("/admin/posts")}
            />
        </div>
    );
}
