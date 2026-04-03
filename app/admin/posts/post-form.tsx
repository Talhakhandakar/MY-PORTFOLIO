"use client";

import React from "react";
import { BlogPost } from "../../data/blog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

interface PostFormProps {
    initialData?: BlogPost;
    onSave: (data: BlogPost) => void;
    onCancel: () => void;
    title: string;
}

export default function PostForm({ initialData, onSave, onCancel, title }: PostFormProps) {
    const [formData, setFormData] = React.useState<BlogPost>(
        initialData || {
            slug: "",
            title: "",
            date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
            categories: [],
            excerpt: "",
            content: ""
        }
    );

    const [newCategory, setNewCategory] = React.useState("");

    const handleAddCategory = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && newCategory.trim()) {
            e.preventDefault();
            if (!formData.categories.includes(newCategory.trim())) {
                setFormData({ ...formData, categories: [...formData.categories, newCategory.trim()] });
            }
            setNewCategory("");
        }
    };

    const removeCategory = (cat: string) => {
        setFormData({ ...formData, categories: formData.categories.filter(c => c !== cat) });
    };

    return (
        <Card className="max-w-4xl border-gray-100 shadow-sm">
            <CardHeader>
                <CardTitle className="text-2xl font-bold">{title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="title">Post Title</Label>
                        <Input
                            id="title"
                            placeholder="Enter post title"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="slug">Slug (URL)</Label>
                        <Input
                            id="slug"
                            placeholder="ui-interactions-of-the-week"
                            value={formData.slug}
                            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label>Categories (Press Enter to add)</Label>
                    <div className="flex flex-wrap gap-2 mb-2 p-2 min-h-[46px] bg-gray-50 rounded-lg border border-dashed border-gray-200">
                        {formData.categories.map(cat => (
                            <Badge key={cat} variant="secondary" className="flex items-center gap-1 bg-white border-gray-200 text-gray-700">
                                {cat}
                                <X className="w-3 h-3 cursor-pointer hover:text-red-500" onClick={() => removeCategory(cat)} />
                            </Badge>
                        ))}
                        {formData.categories.length === 0 && <span className="text-gray-400 text-sm py-1 px-1">No categories added</span>}
                    </div>
                    <Input
                        placeholder="Add a category..."
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        onKeyDown={handleAddCategory}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="excerpt">Excerpt / Meta Description</Label>
                    <Textarea
                        id="excerpt"
                        placeholder="Brief summary of the post..."
                        className="h-20"
                        value={formData.excerpt}
                        onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="content">Post Content (Markdown supported)</Label>
                    <Textarea
                        id="content"
                        placeholder="Write your story here..."
                        className="min-h-[300px] font-mono text-sm"
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    />
                </div>
            </CardContent>
            <CardFooter className="flex gap-4 border-t border-gray-50 pt-6">
                <Button
                    className="bg-teal-600 hover:bg-teal-700 text-white flex-1"
                    onClick={() => onSave(formData)}
                >
                    Save Changes
                </Button>
                <Button
                    variant="outline"
                    className="flex-1"
                    onClick={onCancel}
                >
                    Cancel
                </Button>
            </CardFooter>
        </Card>
    );
}
